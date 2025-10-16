// import { Component, h, State } from '@stencil/core';
// import { User } from '../../components';

// @Component({
//   tag: 'admin-dashboard',
//   styleUrl: './admin-dashboard.css',
//   shadow: false
// })

// export class AdminDashboard {
//   @State() users: User[] = [];
//   @State() showCreateManagerModal: boolean = false;
//   @State() loading: boolean = false;
//   @State() error: string = '';

//   componentWillLoad() {
//     this.fetchUsers();
//   }

//   fetchUsers = async () => {
//     this.loading = true;
//     this.error = '';
//     const token = sessionStorage.getItem('authToken');
//     if (!token) {
//       this.error = 'Not logged in';
//       this.loading = false;
//       return;
//     }

//     try {
//       const res = await fetch('http://localhost:8080/api/auth/all', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!res.ok) throw new Error(await res.text());
//       this.users = await res.json();
//     } catch (err: any) {
//       this.error = err.message;
//     } finally {
//       this.loading = false;
//     }
//   };

//   handleManagerCreated = () => {
//     this.showCreateManagerModal = false;
//     this.fetchUsers();
//   };

//   render() {
//     return (
//       <div class="admin-container">
//         <h2>Admin Dashboard</h2>

//         <button class="create-manager-btn" onClick={() => this.showCreateManagerModal = true}>
//           Create Manager
//         </button>

//         {/* Modal for creating manager */}
//         {this.showCreateManagerModal && (
//           <div class="modal-backdrop" onClick={() => this.showCreateManagerModal = false}>
//             <div class="modal" onClick={e => e.stopPropagation()}>
//               {/* Force role MANAGER and hide dropdown */}
//               <create-user-form
//                 role="MANAGER"
//                 onUserCreated={this.handleManagerCreated}
//               ></create-user-form>
//               <button class="close-btn" onClick={() => this.showCreateManagerModal = false}>Close</button>
//             </div>
//           </div>
//         )}

//         <h3>All Users</h3>
//         {this.loading && <p>Loading users...</p>}
//         {this.error && <p class="error">{this.error}</p>}

//         {!this.loading && !this.error && (
//           <div class="user-grid">
//             {this.users.length === 0 && <p>No users found</p>}
//             {this.users.map(user => (
//               <div class="profile-card">
//                 <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" />
//                 <h4>{user.username}</h4>
//                 <p>{user.email}</p>
//                 <p>{user.role}</p>
//               </div>
//             ))}
//           </div>
//         )}

//         <div class="user-grid">
//           {this.users.filter(u => u.role === 'MANAGER').length === 0 && <p>No managers found</p>}
//           {this.users
//             .filter(u => u.role === 'MANAGER') // show only managers
//             .map(user => (
//               <div class="profile-card">
//                 <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" />
//                 <h4>{user.username}</h4>
//                 <p>{user.email}</p>
//                 <p>{user.role}</p>
//               </div>
//             ))}
//         </div>

//         <app-footer></app-footer>
//       </div>
//     );
//   }
// }




import { Component, h, State } from '@stencil/core';
import { User } from '../../components';

@Component({
  tag: 'admin-dashboard',
  styleUrl: './admin-dashboard.css',
  shadow:true,
})
export class AdminDashboard {
  @State() users: User[] = [];
  @State() showUserModal: boolean = false;
  @State() editingUser?: User;
  @State() loading: boolean = false;
  @State() error: string = '';
  @State() searchTerm: string = '';

  componentWillLoad() {
    this.fetchUsers();
  }

  fetchUsers = async () => {
    this.loading = true;
    this.error = '';
    const token = sessionStorage.getItem('authToken');
    if (!token) {
      this.error = 'Not logged in';
      this.loading = false;
      return;
    }

    try {
      const res = await fetch('http://localhost:8080/api/auth/all-users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(await res.text());
      this.users = await res.json();
    } catch (err: any) {
      this.error = err.message;
    } finally {
      this.loading = false;
    }
  };

  openCreateModal = () => {
    this.editingUser = undefined;
    this.showUserModal = true;
  };

  openEditModal = (user: User) => {
    this.editingUser = user;
    this.showUserModal = true;
  };

  deleteUser = async (user: User) => {
    if (!confirm(`Delete user ${user.username}?`)) return;
    const token = sessionStorage.getItem('authToken');
    try {
      const res = await fetch(`http://localhost:8080/api/auth/delete/${user.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(await res.text());
      this.fetchUsers();
    } catch (err: any) {
      this.error = err.message;
    }
  };

  handleSearch = (e: Event) => {
    this.searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
  };

  filteredUsers() {
    if (!this.searchTerm) return this.users;
    return this.users.filter(u =>
      u.username.toLowerCase().includes(this.searchTerm) ||
      u.email.toLowerCase().includes(this.searchTerm) ||
      u.role.toLowerCase().includes(this.searchTerm)
    );
  }

  handleUserSaved = () => {
    this.showUserModal = false;
    this.fetchUsers();
  };

  render() {
    return (
      <div class="admin-container">
              <app-header></app-header>

        <h2>Admin Dashboard</h2>

        {/* Top Actions */}
        <div class="top-actions">
          <button onClick={this.openCreateModal}>Create Manager</button>
          <input class="search-input"
            type="text"
            placeholder="Search users..."
            value={this.searchTerm}
            onInput={this.handleSearch}
          />
        </div>

        {this.loading && <p>Loading users...</p>}
        {this.error && <p class="error">{this.error}</p>}

        {/* User Grid */}
        <div class="user-grid">
          {this.filteredUsers().length === 0 && <p>No users found</p>}
          {this.filteredUsers().map(user => (
            <div class="profile-card">
              <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" />
              <h4>{user.username}</h4>
              <p>{user.email}</p>
              <p>{user.role}</p>
              <div class="actions">
                <button onClick={() => this.openEditModal(user)}>Edit</button>
                <button onClick={() => this.deleteUser(user)}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for create/edit user */}
        {this.showUserModal && (
          <div class="modal-backdrop" onClick={() => this.showUserModal = false}>
            <div class="modal" onClick={e => e.stopPropagation()}>
              <create-user-form
                role={this.editingUser ? this.editingUser.role : 'MANAGER'}
                user={this.editingUser}
                onUserCreated={this.handleUserSaved}
              ></create-user-form>
              {/* <button onClick={() => this.showUserModal = false}>Close</button> */}
            </div>
          </div>
        )}

        <app-footer></app-footer>
      </div>
    );
  }
}
