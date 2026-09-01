import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  isSubmitting = signal(false);
  error = signal('');

  form = this.fb.nonNullable.group({
    email: ['jwt.test@cotbe.edu.et', Validators.required],
    password: ['Password123!', Validators.required],
  });

  async onSubmit() {
    if (this.form.invalid) return;
    this.isSubmitting.set(true);
    this.error.set('');
    try {
      await this.auth.login(this.form.getRawValue());
      this.router.navigate(['/dashboard']);
    } catch {
      this.error.set('Invalid username or password.');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}



