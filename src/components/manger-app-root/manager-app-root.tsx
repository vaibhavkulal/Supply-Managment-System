import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'manager-app-root',
  styleUrl: 'manager-app-root.css', // now combined CSS
  shadow: false,
})
export class ManagerAppRoot  {
  @State() selectedPage: string = 'Home Page';

  handlePageChange(event: CustomEvent<string>) {
    this.selectedPage = event.detail;
  }
  
  renderPage() {
    switch(this.selectedPage) {
      case 'Home Page':
        return <shipment-list></shipment-list>;
      case 'Salary':
        return <salary-page canEdit={false}></salary-page>;
   
      case 'Stock Management':
        return <stock-list></stock-list>;
      case 'Delivery Management':
        return <delivery-management></delivery-management>;
      default:
        return <div>Page Not Found</div>;
    }
  }

  render() {
    return (
      <div>
        <app-sidebar onPageSelected={(e) => this.handlePageChange(e)}></app-sidebar>
        {/* <app-header></app-header> */}
        <main class="content">
          {this.renderPage()}
        </main>
        <app-footer></app-footer>
      </div>
    );
  }
}
