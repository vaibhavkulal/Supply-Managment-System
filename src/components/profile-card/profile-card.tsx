import { Component, Prop, Event, EventEmitter, h } from '@stencil/core';

@Component({
  tag: 'profile-card',
  styleUrl: 'profile-card.css',
  shadow: true,
})
export class ProfileCard {
  @Prop() name: string;
  @Prop() role: string;
  @Prop() email: string;
  @Prop() image: string;

  @Event() updateUser: EventEmitter<void>;
  @Event() deleteUser: EventEmitter<void>;

  handleUpdate = () => this.updateUser.emit();
  handleDelete = () => this.deleteUser.emit();

  render() {
    return (
      <div class="profile-card">
        <img src={this.image} alt={`${this.name}'s profile`} class="profile-image" />
        <div class="profile-details">
          <h2>{this.name}</h2>
          <p class="role">{this.role}</p>
          <p class="email">{this.email}</p>
        </div>

      </div>
    );
  }
}
