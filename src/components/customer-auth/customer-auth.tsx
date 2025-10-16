import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'customer-auth',
  styleUrl: './customer-auth.css',
  shadow: false,
})
export class CustomerAuth {
  @State() isRegister: boolean = false;
  @State() username: string = '';
  @State() email: string = '';
  @State() password: string = '';
  @State() error: string = '';
  @State() success: string = '';

  toggleForm() {
    this.isRegister = !this.isRegister;
    this.error = '';
    this.success = '';
  }

  handleRegister = async () => {
    this.error = '';
    try {
      const res = await fetch('http://localhost:8080/api/customers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: this.username, email: this.email, password: this.password })
      });
      if (!res.ok) throw new Error(await res.text());
      this.success = 'Registration successful! Please login.';
      this.isRegister = false;
      this.username = '';
      this.email = '';
      this.password = '';
    } catch (err: any) {
      this.error = err.message;
    }
  }

  handleLogin = async () => {
    this.error = '';
    try {
      const res = await fetch('http://localhost:8080/api/customers/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: this.email, password: this.password })
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      sessionStorage.setItem('customerToken', data.token);
      window.location.href = '/customer-dashboard'; // redirect to dashboard
    } catch (err: any) {
      this.error = err.message;
    }
  }

  render() {
    return (
      <div class="auth-container">
        <h2>{this.isRegister ? 'Register' : 'Login'}</h2>
        {this.error && <p class="error">{this.error}</p>}
        {this.success && <p class="success">{this.success}</p>}

        {this.isRegister && (
          <input type="text" placeholder="Username" value={this.username} onInput={e => this.username = (e.target as HTMLInputElement).value} required />
        )}
        <input type="email" placeholder="Email" value={this.email} onInput={e => this.email = (e.target as HTMLInputElement).value} required />
        <input type="password" placeholder="Password" value={this.password} onInput={e => this.password = (e.target as HTMLInputElement).value} required />

        <button onClick={this.isRegister ? this.handleRegister : this.handleLogin}>
          {this.isRegister ? 'Register' : 'Login'}
        </button>

        <p onClick={() => this.toggleForm()} class="toggle-link">
          {this.isRegister ? 'Already have an account? Login' : 'New user? Register'}
        </p>
      </div>
    );
  }
}
