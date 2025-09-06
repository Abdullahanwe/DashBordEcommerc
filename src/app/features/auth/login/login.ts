import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html'
})

export class Login {
  constructor(private _AuthService: AuthService,  private _router: Router) { }
  loginForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)]),
  });

  isLoading = false;

goToSignup() {
  this._router.navigate(['/signup']);
}
  handelForm(): void {

    if (this.loginForm.valid) {
      this.isLoading = true;
      this._AuthService.login(this.loginForm.value).subscribe({
        next: (res:any) => {
          console.log(res);
          if (res.message === 'Done') {
            localStorage.setItem('token', res.data.access_token)
            localStorage.setItem('refresh-token', res.data.refresh_token)
            this.isLoading = false;
            this._AuthService.saveUserData();

            this._router.navigate(['/home']);
          }
        },
        error: (err:any) => {
          this.isLoading = false;
          console.log(err);
        }
      })
    }
  }
}
