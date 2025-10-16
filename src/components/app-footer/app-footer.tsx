import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'app-footer',
  styleUrl: 'app-footer.css',
  shadow: true,
})
export class AppFooter {
  @State() showProfile: boolean = false;
  @State() userId: string = '';
  @State() userName: string = '';
  @State() userRole: string = '';
  @State() userEmail: string = '';
  @State() userContact: string = '';
  @State() userImage: string = '';

  componentWillLoad() {
    this.fetchLoggedInUser();
  }

  async fetchLoggedInUser() {
    const token = sessionStorage.getItem('authToken');
    if (!token) {
      console.error('User is not logged in');
      return;
    }

    try {
      const res = await fetch('http://localhost:8080/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error(await res.text());

      const user = await res.json();
      this.userId = user.id || '';
      this.userName = user.username || 'Unknown User';
      this.userRole = user.role || '';
      this.userEmail = user.email || '';
      this.userContact = user.contact || '';
      this.userImage =
        user.image || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
    } catch (err: any) {
      console.error('Failed to fetch user:', err.message);
    }
  }

  toggleProfile() {
    this.showProfile = !this.showProfile;
  }

  logout() {
    sessionStorage.clear();
    window.location.href = '/'; // redirect to login page
  }

  render() {
    return (
      <footer class="footer">
        <div class="footer-left">SMS © 2025</div>
        <div class="footer-right">
          <button class="footer-btn" onClick={() => this.toggleProfile()}>Profile</button>
          <button class="footer-btn" onClick={() => this.logout()}>Logout</button>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>

        {this.showProfile && (
          <div class="modal-backdrop" onClick={() => this.toggleProfile()}>
            <div class="modal" onClick={(e) => e.stopPropagation()}>
              <div class="profile-card">
                <img src={this.userImage} alt="User Image" />
                {/* <h4>{this.userName}</h4> */}
                <p><strong>ID:</strong> {this.userId }</p>

                <p><strong>Name:</strong> {this.userName}</p>
                <p><strong>Role:</strong> {this.userRole}</p>
                <p><strong>Email:</strong> {this.userEmail}</p>
                {this.userContact && <p><strong>Phone:</strong> {this.userContact}</p>}
              </div>
              <button style={{ marginTop: '10px' }} onClick={() => this.toggleProfile()}>Close</button>
            </div>
          </div>
        )}
      </footer>
    );
  }
}
