// Formulaire "réactif" : le formulaire et ses validations sont définis dans la classe
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],   // nécessaire pour [formGroup] et formControlName
  selector: 'app-todo-reactive-form',
  styleUrl: './todo-reactive-form.css',
  templateUrl: './todo-reactive-form.html',
})
export class TodoReactiveForm {
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = signal('');

  // FormGroup = le formulaire ; FormControl = un champ (valeur initiale + validateurs)
  loginForm = new FormGroup({
    login: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  onSubmit(): void {
    if (this.loginForm.invalid) return;
    const { login, password } = this.loginForm.getRawValue();   // valeurs des champs
    this.errorMessage.set('');
    this.authService.login(login, password).subscribe({
      next: () => this.router.navigate(['']),                    // connecté : vers la liste
      error: (err) =>
        this.errorMessage.set(err.status === 401 ? 'Login ou mot de passe incorrect.' : 'Serveur injoignable.'),
    });
  }
}
