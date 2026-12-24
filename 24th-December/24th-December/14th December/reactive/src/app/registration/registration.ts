import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css'
})
export class Registration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    mobile: new FormControl('', [Validators.required, this.mobileValidator]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  }, {
    validators: this.passwordMatch
  });

  mobileValidator(control: AbstractControl): ValidationErrors | null {
  const val = control.value || '';
  if (!val) return null; // Handled by Validators.required

  if (!/^\d+$/.test(val)) {
    return { notNumbers: true };
  }
  if (val.startsWith('0')) {
    return { startsWithZero: true };
  }
  if (val.length !== 10) {
    return { invalidLength: true };
  }
  return null;
}


  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }


  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}         
