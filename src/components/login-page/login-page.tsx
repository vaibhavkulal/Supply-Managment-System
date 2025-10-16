import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'login-page',
  styleUrl: 'login-page.css',
  shadow: false,
})
export class LoginPage {
  @State() username: string = '';
  @State() password: string = '';
  @State() error: string = '';
  @State() loading: boolean = false;

  handleLogin = async (e: Event) => {
    e.preventDefault();
    this.error = '';
    this.loading = true;

    try {
      const res = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: this.username,
          password: this.password,
        }),
      });

      this.loading = false;

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || 'Login failed');
      }

      const data = await res.json();

      if (data.error) {
        this.error = data.error;
        return;
      }

      // Save session data safely
      sessionStorage.setItem('authToken', data.token || '');
      sessionStorage.setItem('userName', data.username || '');
      sessionStorage.setItem('userRole', data.role || '');
      sessionStorage.setItem('userEmail', data.email || '');
      sessionStorage.setItem('userContact', data.contact || '');
      sessionStorage.setItem(
        'userImage',
        data.image || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
      );

      // Store userId if available
      if (data.id != null) {
        sessionStorage.setItem('userId', data.id.toString());
      } else {
        sessionStorage.setItem('userId', data.id); // fallback
      }
      console.log('Login response:', data);


      // Redirect based on role
      switch (data.role) {
        case 'ADMIN':
          window.location.href = '/admin-dashboard';
          break;
        case 'MANAGER':
          window.location.href = '/manager-dashboard';
          break;
        case 'EMPLOYEE':
          window.location.href = '/employee-dashboard';
          break;
        case 'SUPPLIER':
          window.location.href = '/supplier-dashboard';
          break;
        default:
          this.error = 'Unknown user role.';
      }
    } catch (err: any) {
      this.loading = false;
      this.error = err.message || 'Something went wrong.';
    }
  };

  render() {
    return (
      <div class="login-container">
        <h2>Login</h2>

        {this.error && <p class="error">{this.error}</p>}
        {this.loading && <p>Logging in...</p>}

        <form onSubmit={this.handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={this.username}
            onInput={(e) => (this.username = (e.target as HTMLInputElement).value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={this.password}
            onInput={(e) => (this.password = (e.target as HTMLInputElement).value)}
            required
          />

          <button type="submit" disabled={this.loading}>
            {this.loading ? 'Please wait...' : 'Login'}
          </button>
        </form>
      </div>
    );
  }
}
