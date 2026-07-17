import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  userForm: FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl(''),
  });

  router = inject(Router);    // for navigation 

  onSubmit() {
    const formValue = this.userForm.value;

    if (formValue.username == 'admin' && formValue.password == '123456789') {
      this.router.navigateByUrl('dashboard');
    } else {
      alert('wrong credentials');
    }
  }
}
