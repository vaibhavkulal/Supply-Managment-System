import { Component, h, State, Prop } from '@stencil/core';

interface Salary {
  id: number;
  employee: { username: string };
  position: string;
  salaryAmount: number;
}

@Component({
  tag: 'salary-page',
  styleUrl: 'salary-page.css',
  shadow: false,
})
export class SalaryPage {
  @State() salaries: Salary[] = [];
  @State() searchTerm: string = '';
  @State() editingSalary: Salary | null = null;

  @Prop() canEdit: boolean = false; // <-- Admin or manager

  async componentWillLoad() {
    try {
      const res = await fetch('http://localhost:8080/api/salaries');
      this.salaries = await res.json();
    } catch (err) {
      console.error(err);
    }
  }

  filteredSalaries() {
    return this.salaries.filter(s =>
      s.employee.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.position.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  startEdit(salary: Salary) {
    if (!this.canEdit) return; // Only admins
    this.editingSalary = { ...salary };
  }

  saveEdit() {
    if (!this.editingSalary) return;
    fetch(`http://localhost:8080/api/salaries/${this.editingSalary.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.editingSalary),
    }).then(() => {
      // Update local state
      const index = this.salaries.findIndex(s => s.id === this.editingSalary!.id);
      if (index >= 0) this.salaries[index] = { ...this.editingSalary! };
      this.editingSalary = null;
    });
  }

  cancelEdit() {
    this.editingSalary = null;
  }

  render() {
    return (
      <div class="page-container">
        <input
          type="text"
          placeholder="Search..."
          value={this.searchTerm}
          onInput={(e: any) => this.searchTerm = e.target.value}
        />

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Employee Name</th>
              <th>Position</th>
              <th>Salary</th>
              {this.canEdit && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {this.filteredSalaries().map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td>{s.employee.username}</td>
                <td>{s.position}</td>
                <td>{s.salaryAmount}</td>
                {this.canEdit && (
                  <td>
                    <button onClick={() => this.startEdit(s)}>Edit</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {this.editingSalary && (
          <div class="edit-popup">
            <h3>Edit Salary</h3>
            <input
              type="number"
              value={this.editingSalary.salaryAmount}
              onInput={(e: any) => this.editingSalary!.salaryAmount = e.target.valueAsNumber}
            />
            <button onClick={() => this.saveEdit()}>Save</button>
            <button onClick={() => this.cancelEdit()}>Cancel</button>
          </div>
        )}
      </div>
    );
  }
}
