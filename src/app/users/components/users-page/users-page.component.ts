import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import type { UserInput } from '../../models/user.model';
import { UserTableComponent } from '../user-table/user-table.component';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-users-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UserTableComponent, UserFormComponent],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.css',
})
export class UsersPageComponent {
  private readonly userService = inject(UserService);

  readonly users = this.userService.users;

  addUser(input: UserInput): void {
    this.userService.addUser(input);
  }

  deleteUser(id: string): void {
    this.userService.deleteUser(id);
  }
}
