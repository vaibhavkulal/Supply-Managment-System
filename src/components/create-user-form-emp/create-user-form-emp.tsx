import { Component, h, State, Prop, Event, EventEmitter, Watch } from '@stencil/core';
import { User } from '../../components';

@Component({
  tag: 'create-user-form-emp',
  styleUrl: './create-user-form.css',
  shadow: false,
})
export class CreateUserFormEmp {
  @Prop() user?: User;

  @Watch('user')
  userChanged(newUser: User) {
    if (newUser) {
      this.username = newUser.username;
      this.email = newUser.email;
      this.role = newUser.role;
      this.password = '';
      this.contact = newUser.contact || '';
    } else {
      this.username = '';
      this.email = '';
      this.role = 'EMPLOYEE';
      this.password = '';
      this.contact = '';
    }
  }

  @State() username: string = '';
  @State() email: string = '';
  @State() password: string = '';
  @State() role: string = 'EMPLOYEE';
  @State() contact: string = '';
  @State() error: string = '';
  @State() success: string = '';
  @State() isSubmitting: boolean = false;

  @Event() userCreated: EventEmitter<void>;

  handleSubmit = async (e: Event) => {
    e.preventDefault();
    this.error = '';
    this.success = '';
    this.isSubmitting = true;

    const token = sessionStorage.getItem('authToken');
    if (!token) {
      this.error = 'You must be logged in';
      this.isSubmitting = false;
      return;
    }

    const isUpdate = !!this.user;
    const url = isUpdate
      ? `http://localhost:8080/api/auth/update/${this.user.id}`
      : 'http://localhost:8080/api/auth/create-user';
    const method = isUpdate ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          username: this.username,
          email: this.email,
          role: this.role,
          password: this.password ,
          contact: this.contact,
        }),
      });

      if (!res.ok) {
        const message = await res.text();
        throw new Error(message || 'Failed to save user');
      }

      await res.json();
      this.success = isUpdate
        ? `User "${this.username}" updated successfully`
        : `User "${this.username}" created successfully`;

      if (!isUpdate) {
        this.username = '';
        this.email = '';
        this.password = '';
        this.role = 'EMPLOYEE';
        this.contact = '';
      }

      this.userCreated.emit();
    } catch (err: any) {
      this.error = err.message;
    } finally {
      this.isSubmitting = false;
    }
  };

  render() {
    const isUpdate = !!this.user;
    return (
      <form class="create-user-form" onSubmit={this.handleSubmit}>
        <h3>{isUpdate ? 'Edit User' : 'Create Employee / Supplier'}</h3>

        {this.error && <p class="error">{this.error}</p>}
        {this.success && <p class="success">{this.success}</p>}

        <input
          type="text"
          placeholder="Username"
          value={this.username}
          onInput={e => (this.username = (e.target as HTMLInputElement).value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={this.email}
          onInput={e => (this.email = (e.target as HTMLInputElement).value)}
          required
        />
        <input
          type="password"
          placeholder={isUpdate ? 'New Password (optional)' : 'Password'}
          value={this.password}
          onInput={e => (this.password = (e.target as HTMLInputElement).value)}
          required={!isUpdate}
        />
        <input
          type="text"
          placeholder="Contact"
          value={this.contact}
          onInput={e => (this.contact = (e.target as HTMLInputElement).value)}
        />

        <select
          onChange={e => (this.role = (e.target as HTMLSelectElement).value)}
          required
        >
          <option value="EMPLOYEE" selected={this.role === 'EMPLOYEE'}>Employee</option>
          <option value="SUPPLIER" selected={this.role === 'SUPPLIER'}>Supplier</option>
        </select>

        <button type="submit" disabled={this.isSubmitting}>
          {this.isSubmitting
            ? isUpdate
              ? 'Updating...'
              : 'Creating...'
            : isUpdate
            ? 'Update'
            : 'Create'}
        </button>
      </form>
    );
  }
}
