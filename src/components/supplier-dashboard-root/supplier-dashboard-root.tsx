import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'supplier-dashboard-root',
  styleUrl: './supplier-dashboard-root.css',
  shadow: false,
})
export class SupplierDashboardRoot {
  @State() selectedPage: string = 'Profile';

  renderPage() {
    switch (this.selectedPage) {
      case 'Profile':
        return <delivery-person-info></delivery-person-info>;
      case 'Assigned':
        return <delivery-orders type="assigned"></delivery-orders>;
      case 'Completed':
        return <delivery-list></delivery-list>;
      default:
        return <div>Page Not Found</div>;
    }
  }

  logout() {
    sessionStorage.clear();
    window.location.href = '/login';
  }

  render() {
    return (
      <div class="supplier-dashboard">
        <nav class="supplier-sidebar">
          <ul>
            <li class={{ active: this.selectedPage === 'Profile' }} onClick={() => (this.selectedPage = 'Profile')}>Profile</li>
            <li class={{ active: this.selectedPage === 'Assigned' }} onClick={() => (this.selectedPage = 'Assigned')}>Assigned Deliveries</li>
            <li class={{ active: this.selectedPage === 'Completed' }} onClick={() => (this.selectedPage = 'Completed')}>Completed Deliveries</li>
          </ul>
        </nav>
        <main class="supplier-content">{this.renderPage()}</main>
        <app-footer></app-footer>
      </div>
    );
  }
}
