import { Component, h, State } from '@stencil/core';

interface Leave {
    id: number;
    leaveDate: string;
    reason: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

@Component({
    tag: 'employee-leave-application',
    styleUrl: 'employee-leave-application.css',
    shadow: false,
})
export class EmployeeLeaveApplication {
    @State() leaveDate: string = '';
    @State() reason: string = '';
    @State() message: string = '';
    @State() loading: boolean = false;
    @State() leaves: Leave[] = []; // existing leave applications

    componentWillLoad() {
        this.fetchLeaves();
    }

    async fetchLeaves() {
        // Placeholder for backend fetch
        // Replace with actual API call to Spring Boot later
        this.leaves = [
            { id: 1, leaveDate: '2025-10-20', reason: 'Medical', status: 'Approved' },
            { id: 2, leaveDate: '2025-10-25', reason: 'Vacation', status: 'Pending' },
            { id: 3, leaveDate: '2025-11-05', reason: 'Personal', status: 'Rejected' },
        ];

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    async submitLeave() {
        if (!this.leaveDate || !this.reason) {
            this.message = 'Please fill out all fields.';
            return;
        }

        this.loading = true;
        this.message = '';

        try {
            const newLeave: Leave = {
                id: this.leaves.length + 1,
                leaveDate: this.leaveDate,
                reason: this.reason,
                status: 'Pending', // new leave is pending by default
            };

            // Placeholder for POST API call to Spring Boot later
            const response = await fetch('http://localhost:8080/api/leaves', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              credentials: 'include',
              body: JSON.stringify({ leaveDate: this.leaveDate, reason: this.reason })
            });
            const createdLeave = await response.json();
            console.log(createdLeave);

            this.leaves = [...this.leaves, newLeave]; // add to local state
            this.message = `Leave applied for ${this.leaveDate}. Waiting for manager approval.`;
            this.leaveDate = '';
            this.reason = '';
        } catch (error) {
            console.error(error);
            this.message = 'Failed to apply for leave. Please try again later.';
        } finally {
            this.loading = false;
        }
    }

    render() {
        return (
            <div class="leave-form">
                <h3>Apply for Leave</h3>
                <input
                    type="date"
                    value={this.leaveDate}
                    min={new Date().toISOString().split('T')[0]} // prevents selecting past dates
                    onInput={(e: any) => this.leaveDate = e.target.value}
                />
                <textarea
                    placeholder="Reason"
                    value={this.reason}
                    onInput={(e: any) => this.reason = e.target.value}
                ></textarea>
                <button onClick={() => this.submitLeave()} disabled={this.loading}>
                    {this.loading ? 'Submitting...' : 'Submit'}
                </button>
                {this.message && <p class="success">{this.message}</p>}

                <h4>Your Leave Applications</h4>
                {this.leaves.length === 0 ? (
                    <p>No leave applications yet.</p>
                ) : (
                    <table class="leave-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>Reason</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.leaves.map(leave => (
                                <tr key={leave.id}>
                                    <td>{leave.id}</td>
                                    <td>{leave.leaveDate}</td>
                                    <td>{leave.reason}</td>
                                    <td
                                        class={{
                                            approved: leave.status === 'Approved',
                                            pending: leave.status === 'Pending',
                                            rejected: leave.status === 'Rejected',
                                        }}
                                    >
                                        {leave.status}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        );
    }
}
