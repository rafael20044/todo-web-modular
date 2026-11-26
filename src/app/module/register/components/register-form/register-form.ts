import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UiButton, UiCard, UiInput } from '../../../../shared/components';
import { IUserRegister } from '../../../../shared/model/user/IUserRegister';
import { AlertService, HttpService } from '../../../../shared/services';
import { IResponseLogin } from '../../../../shared/model/user/IResponseLogin';
import { environment } from '../../../../../environments/environment.development';
import { ACCES_TOKEN } from '../../../../shared/consts/const';

@Component({
  imports: [ReactiveFormsModule, RouterLink, UiCard, UiInput, UiButton],
  selector: 'app-register-form',
  templateUrl: './register-form.html',
  styleUrl: './register-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly http = inject(HttpService);
  private readonly route = inject(Router);
  private readonly alert = inject(AlertService);

  protected readonly form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const userRegister = {
      username: this.form.value.username || '',         
      email: this.form.value.email || '',
      password: this.form.value.password || '',
    } satisfies IUserRegister;

    const url = `${environment.apiUrl}${environment.endpoints.users}`;
    const response = this.http.post<IResponseLogin>(url, userRegister);

    if (!response) {
      console.error('Error al registrarse');
      return;
    }
    
    response.subscribe({
      next: (response) => {
        this.alert.success('Usuario registrado correctamente');
        this.route.navigate(['/login']);
      },
      error: (error) => {
        console.error(error);
        this.alert.error(error.error.message);
      }
    });
    
  }
}