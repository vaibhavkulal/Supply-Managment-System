import { Component, h, State, Prop, Event, EventEmitter, Watch } from '@stencil/core';
import { User } from '../../types/user';

@Component({
  tag: 'create-user-form',
  styleUrl: './create-user-form.css',
  shadow: true,
})
export class CreateUserForm {
  @Prop() role: string = 'MANAGER';
  @Prop() user?: User;

  @State() username: string = '';
  @State() email: string = '';
  @State() num: string = '';
  @State() password: string = '';
  @State() error: string = '';
  @State() success: string = '';

  @Event() userCreated: EventEmitter<void>;

  componentWillLoad() {
    if (this.user) this.populateFields(this.user);
  }

  @Watch('user')
  userChanged(newValue: User) {
    if (newValue) this.populateFields(newValue);
  }

  populateFields(user: User) {
    this.username = user.username || '';
    this.email = user.email || '';
    this.num = user.contact || '';
    this.role = user.role || 'MANAGER';
    this.password = '';
  }

  handleSubmit = async (e: Event) => {
    e.preventDefault();
    this.error = '';
    this.success = '';

    const token = sessionStorage.getItem('authToken');
    if (!token) {
      this.error = 'You must be logged in';
      return;
    }

    const url = this.user ? `http://localhost:8080/api/auth/update/${this.user.id}` : 'http://localhost:8080/api/auth/create-user';
    const method = this.user ? 'PUT' : 'POST';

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
          contact: this.num,
          role: this.role,
          password: this.password || undefined,
        }),
      });

      if (!res.ok) throw new Error((await res.text()) || 'Failed to save user');

      this.success = this.user
        ? `User "${this.username}" updated successfully`
        : `Manager "${this.username}" created successfully`;

      if (!this.user) {
        this.username = '';
        this.email = '';
        this.num = '';
        this.password = '';
      }

      this.userCreated.emit();
    } catch (err: any) {
      this.error = err.message;
    }
  };

  render() {
    return (
      <form class="create-user-form" onSubmit={this.handleSubmit}>
        <h3>{this.user ? 'Edit User' : 'Create Manager'}</h3>

        {this.error && <p class="error">{this.error}</p>}
        {this.success && <p class="success">{this.success}</p>}

        <input type="text" placeholder="Username" value={this.username} onInput={e => (this.username = (e.target as HTMLInputElement).value)} required />

        <input type="email" placeholder="Email" value={this.email} onInput={e => (this.email = (e.target as HTMLInputElement).value)} required />

        <input type="number" placeholder="Number" value={this.num} onInput={e => (this.num = (e.target as HTMLInputElement).value)} required />

        <input
          type="password"
          placeholder={this.user ? 'New Password (optional)' : 'Password'}
          value={this.password}
          onInput={e => (this.password = (e.target as HTMLInputElement).value)}
          required={!this.user}
        />

        <input type="hidden" value={this.role} />

        {/* ✅ Button always below inputs */}
        <button class="btn" type="submit">{this.user ? 'Update User' : 'Create Manager'}</button>
      </form>
    );
  }
}
