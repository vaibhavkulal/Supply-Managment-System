import { Component, h, State, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'app-sidebar',
  styleUrl: 'app-sidebar.css',
  shadow: false,
})
export class AppSidebar {
  @State() activeItem: string = 'Home Page';
  @State() showCreateUserModal: boolean = false;

  @Event() pageSelected: EventEmitter<string>; // emit selected page

  handleClick(item: string) {
    this.activeItem = item;
    if (item !== 'Create Employee') {
      this.pageSelected.emit(item); // notify parent for other pages
    } else {
      this.showCreateUserModal = true; // open modal for creating employee
    }
  }

  closeModal() {
    this.showCreateUserModal = false;
  }

  render() {
    return (
      <aside class="sidebar">
        <div class="logo">Manager Page</div>
        <nav>
          <ul>
            <li class={{ active: this.activeItem === 'Home Page' }} onClick={() => this.handleClick('Home Page')}>Home Page</li>
            <li class={{ active: this.activeItem === 'Salary' }} onClick={() => this.handleClick('Salary')}>Salary</li>
            <li class={{ active: this.activeItem === 'Stock Management' }} onClick={() => this.handleClick('Stock Management')}>Stock Management</li>
            <li class={{ active: this.activeItem === 'Create Employee' }} onClick={() => this.handleClick('Create Employee')}>Create Employee</li>
            <li class={{ active: this.activeItem === 'Delivery Management' }} onClick={() => this.handleClick('Delivery Management')}>Delivery Management</li>
          </ul>
        </nav>

        {/* Modal for creating employee */}
        {this.showCreateUserModal && (
          <div class="modal-backdrop" onClick={() => this.closeModal()}>
            <div class="modal" onClick={e => e.stopPropagation()}>
              <create-user-form-emp onUserCreated={() => this.closeModal()}></create-user-form-emp>
              <button class="close-btn" onClick={() => this.closeModal()}>X</button>
            </div>
          </div>
        )}

      </aside>
    );
  }
}
