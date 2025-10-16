import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'employee-info-card',
  styleUrl: 'employee-info-card.css',
  shadow: false,
})
export class EmployeeInfoCard {
  @State() employee: any = null;

  componentWillLoad() {
    this.fetchEmployeeData();
  }

  async fetchEmployeeData() {
    try {
      // Assuming Spring Boot runs on localhost:8080
      const response = await fetch('http://localhost:8080/api/employees/me', {
        credentials: 'include' // send cookies for session-based auth
      });

      if (!response.ok) throw new Error('Failed to fetch employee data');

      this.employee = await response.json();
    } catch (error) {
      console.error('Error fetching employee data:', error);
    }
  }

  render() {
    if (!this.employee) return <div>Loading employee information...</div>;

    return (
      <div class="info-card">
        <h2>{this.employee.name}</h2>
        <p><strong>Role:</strong> {this.employee.role}</p>
        <p><strong>Joining Date:</strong> {this.employee.joiningDate}</p>
        <p><strong>Salary:</strong> {this.employee.salary}</p>
        <p><strong>Manager:</strong> {this.employee.manager}</p>
        <p><strong>Email:</strong> {this.employee.email}</p>
      </div>
    );
  }
}
