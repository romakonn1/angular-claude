import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { User } from '../../models/user.model';

@Component({
  selector: 'app-user-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './user-table.component.html',
  styleUrl: './user-table.component.css',
})
export class UserTableComponent {
  readonly users = input.required<User[]>();
  readonly deleteUser = output<string>();

  onDelete(id: string): void {
    this.deleteUser.emit(id);
  }
}
