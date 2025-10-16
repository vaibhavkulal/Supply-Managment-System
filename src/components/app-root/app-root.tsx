import { Component, h } from '@stencil/core';
import '@stencil/router';

@Component({
  tag: 'app-root',
  styleUrl: 'app-root.css',
  shadow: false,
})
export class AppRoot {
  render() {
    return (
      <stencil-router>
        {/* ==================== LOGIN ==================== */}
        <stencil-route url="/" component="login-page" exact={true} />

        {/* ==================== ADMIN DASHBOARD ==================== */}
        <stencil-route url="/admin-dashboard" component="admin-dashboard" />

        {/* ==================== MANAGER DASHBOARD ==================== */}
        <stencil-route url="/manager-dashboard" component="manager-app-root" />

        {/* ==================== EMPLOYEE DASHBOARD ==================== */}
        <stencil-route url="/employee-dashboard" component="employee-app-root" />

        {/* ==================== SUPPLIER DASHBOARD ==================== */}
        <stencil-route url="/supplier-dashboard" component="supplier-dashboard-root" />
      </stencil-router>
    );
  }
}
