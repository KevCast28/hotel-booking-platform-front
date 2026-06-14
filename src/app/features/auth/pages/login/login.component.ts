import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/login-request';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginRequest: LoginRequest = {
    email: '',
    password: '',
  };

  constructor(private authService: AuthService) {}

  login(): void {
    this.authService.login(this.loginRequest).subscribe({
      next: (response) => {
        localStorage.setItem(
          'user',
          JSON.stringify(response)
        );

        console.log('Login exitoso');

        console.log(response);
      },

      error: (error) => {
        console.error(error);
      },
    });
  }
}
