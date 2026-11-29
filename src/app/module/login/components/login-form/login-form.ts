import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UiButton, UiCard, UiInput } from '../../../../shared/components';
import { IUserLogin } from '../../../../shared/model/user/IUserLogin';
import { AlertService, HttpService, LocalStorageService } from '../../../../shared/services';
import { IResponseLogin } from '../../../../shared/model/user/IResponseLogin';
import { environment } from '../../../../../environments/environment.development';
import { Const } from '../../../../shared/consts/const';

@Component({
  imports: [ReactiveFormsModule, RouterLink, UiCard, UiInput, UiButton],
  selector: 'app-login-form',
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly http = inject(HttpService);
  private readonly alert = inject(AlertService);
  private readonly storage = inject(LocalStorageService);
  private readonly router = inject(Router);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const userLogin = {
      email: this.form.value.email || '',
      password: this.form.value.password || '',
    } satisfies IUserLogin;

    const url = `${environment.apiUrl}${environment.endpoints.auth.login}`;
    const response = this.http.post<IResponseLogin>(url, userLogin);

    if (!response) {
      this.alert.error('Error al intentar logear');
      return;
    }

    response.subscribe({
      next: (response) => {
        this.storage.setItem(Const.ACCESS_TOKEN, response.accessToken);
        this.storage.setItem(Const.USER_ID, response.id);
        this.router.navigate(['/home']);
      },
      error: (error) => {
        this.alert.error(error.error.message);
      },
    });

  }
}
