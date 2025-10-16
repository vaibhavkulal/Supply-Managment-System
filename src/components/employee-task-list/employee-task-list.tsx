import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'employee-task-list',
  styleUrl: 'employee-task-list.css',
  shadow: false,
})
export class EmployeeTaskList {
  @State() tasks: any[] = [];
  @State() loading: boolean = true;

  componentWillLoad() {
    this.fetchTasks();
  }

  async fetchTasks() {
    try {
      // Temporary placeholder until backend is ready
      // Replace this with actual API call to Spring Boot later
      // e.g., fetch('http://localhost:8080/api/tasks/me')
      this.tasks = [
        { id: 1, title: 'Prepare monthly report', deadline: '2025-10-20', assignedBy: 'John Doe' },
        { id: 2, title: 'Update client database', deadline: '2025-10-18', assignedBy: 'John Doe' },
      ];
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      this.loading = false;
    }
  }

  render() {
    if (this.loading) {
      return <div>Loading tasks...</div>;
    }

    if (this.tasks.length === 0) {
      return <div>No tasks assigned yet.</div>;
    }

    return (
      <table class="task-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Task</th>
            <th>Deadline</th>
            <th>Assigned By</th>
          </tr>
        </thead>
        <tbody>
          {this.tasks.map(task => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{task.deadline}</td>
              <td>{task.assignedBy}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
}
