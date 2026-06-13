import { Injectable, signal } from '@angular/core';
import type { User, UserInput } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly _users = signal<User[]>([
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', status: 'active' },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'editor', status: 'active' },
    { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'viewer', status: 'inactive' },
    { id: '4', name: 'David Brown', email: 'david@example.com', role: 'editor', status: 'active' },
    { id: '5', name: 'Eve Davis', email: 'eve@example.com', role: 'viewer', status: 'inactive' },
  ]);

  readonly users = this._users.asReadonly();

  addUser(input: UserInput): void {
    const newUser: User = { id: crypto.randomUUID(), ...input };
    this._users.update((list) => [...list, newUser]);
  }

  deleteUser(id: string): void {
    this._users.update((list) => list.filter((u) => u.id !== id));
  }
}
