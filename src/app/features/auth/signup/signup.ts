import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth-service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {
  constructor(private _AuthService: AuthService, private _router: Router) { }
  signupForm: FormGroup = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(20)]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)]),
    confirmPassword: new FormControl(null),
    phone: new FormControl(null, [Validators.required, Validators.pattern(/^(002|\+2)?01[0125][0-9]{8}$/)])
  });

  isLoading = false;

  handelForm(): void {

    if (this.signupForm.valid) {
      this.isLoading = true;
      this._AuthService.register(this.signupForm.value).subscribe({
        next: (res:any) => {
          console.log(res);
          if (res.message === 'Done') {
            this.isLoading = false;

            this._router.navigate(['/login']);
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
