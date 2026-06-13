import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import type { UserInput, UserRole, UserStatus } from '../../models/user.model';

interface UserFormControls {
  name: FormControl<string>;
  email: FormControl<string>;
  role: FormControl<UserRole>;
  status: FormControl<UserStatus>;
}

@Component({
  selector: 'app-user-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css',
})
export class UserFormComponent {
  readonly addUser = output<UserInput>();

  private readonly fb = inject(FormBuilder);

  readonly submitAttempted = signal(false);

  readonly form: FormGroup<UserFormControls> = this.fb.group({
    name: this.fb.nonNullable.control('', [Validators.required]),
    email: this.fb.nonNullable.control('', [Validators.required, Validators.email]),
    role: this.fb.nonNullable.control<UserRole>('viewer'),
    status: this.fb.nonNullable.control<UserStatus>('active'),
  }) as FormGroup<UserFormControls>;

  isInvalid(controlName: keyof UserFormControls): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.touched || this.submitAttempted());
  }

  onSubmit(): void {
    this.submitAttempted.set(true);
    if (this.form.invalid) return;

    const raw = this.form.getRawValue();
    this.addUser.emit({
      name: raw.name.trim(),
      email: raw.email.trim(),
      role: raw.role,
      status: raw.status,
    });

    this.form.reset({ name: '', email: '', role: 'viewer', status: 'active' });
    this.submitAttempted.set(false);
  }
}
