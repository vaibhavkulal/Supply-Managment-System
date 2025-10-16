import { Component, h, State, Event, EventEmitter } from '@stencil/core';
import './register-form.css';

@Component({
  tag: 'register-form',
  styleUrl: './register-form.css',
  shadow: false,
})
export class RegisterForm {
  @State() username = '';
  @State() password = '';
  @State() email = '';
  @State() message = '';
  @State() loading = false;
  @State() role = 'CUSTOMER';

  @State() errors: { username?: string; email?: string; password?: string } = {};

  private validate() {
    const e: { username?: string; email?: string; password?: string } = {};
    if (!this.username || this.username.trim().length < 3) e.username = 'Username must be at least 3 characters';
    if (!this.email || !/^\S+@\S+\.\S+$/.test(this.email)) e.email = 'Enter a valid email';
    if (!this.password || this.password.length < 8) e.password = 'Password must be at least 8 characters';
    this.errors = e;
    return Object.keys(e).length === 0;
  }


  // emit payload (e.g. { username }) and make the event composed/bubbling so React can catch it
  @Event({ bubbles: true, composed: true }) registerSuccess: EventEmitter<{ username: string }>;

  handleChange = (e: any) => {
    const { name, value } = e.target;
    (this as any)[name] = value;
  };

  handleRegister = async (e?: Event) => {
    if (e && typeof (e as any).preventDefault === 'function') (e as any).preventDefault();

    if (!this.validate()) return;

    this.loading = true;

    const payload = {
      username: this.username,
      password: this.password,
      email: this.email,
      role: this.role || 'CUSTOMER',
    };

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const registeredUsername = this.username;
        this.username = '';
        this.password = '';
        this.email = '';
        this.message = '✅ Registration successful! Redirecting to login...';

        setTimeout(() => {
          this.registerSuccess.emit({ username: registeredUsername });
          this.message = '';
        }, 1000);
      } else {
        const errText = await res.text();
        this.message = '❌ Registration failed: ' + errText;
      }
    } catch (err) {
      this.message = '⚠️ Could not connect to server.';
      console.error(err);
    } finally {
      this.loading = false;
    }
  };

  render() {
    return (
      <div class="register-container">
        <h2>Register</h2>

        <div class="form-row">
          <label>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={this.username}
              onInput={this.handleChange}
              disabled={this.loading}
            />
            {this.errors.username && <div class="error">{this.errors.username}</div>}
          </label>

          <label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={this.email}
              onInput={this.handleChange}
              disabled={this.loading}
            />
            {this.errors.email && <div class="error">{this.errors.email}</div>}
          </label>

          <label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={this.password}
              onInput={this.handleChange}
              disabled={this.loading}
            />
            {this.errors.password && <div class="error">{this.errors.password}</div>}
          </label>
        </div>

        <button onClick={this.handleRegister} disabled={this.loading}>
          {this.loading ? 'Registering...' : 'Register'}
        </button>

        {this.message && <p class="message">{this.message}</p>}
      </div>
    );
  }
}