import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'employee-dashboard-root',
  styleUrl: './employee-dashboard-root.css',
  shadow: false,
})
export class EmployeeDashboardRoot {
  @State() selectedPage: string = 'Info';

  renderPage() {
    switch(this.selectedPage) {
      case 'Info':
        return <employee-info-card></employee-info-card>;
      case 'Tasks':
        return <employee-task-list></employee-task-list>;
      case 'Leave':
        return <employee-leave-application></employee-leave-application>;
      default:
        return <div>Page Not Found</div>;
    }
  }

  render() {
    return (
      <div class="employee-dashboard">
        <nav class="employee-sidebar">
          <ul>
            <li class={{active: this.selectedPage==='Info'}} onClick={()=>this.selectedPage='Info'}>My Info</li>
            <li class={{active: this.selectedPage==='Tasks'}} onClick={()=>this.selectedPage='Tasks'}>Tasks</li>
            <li class={{active: this.selectedPage==='Leave'}} onClick={()=>this.selectedPage='Leave'}>Leave Application</li>
          </ul>
        </nav>
        <main class="employee-content">
          {this.renderPage()}
        </main>
      </div>
    );
  }
}
