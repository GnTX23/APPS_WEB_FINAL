import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;

  cargando     = false; 
  errorMensaje = '';    
  mostrarPass  = false; 

  constructor(
    private fb:          FormBuilder,
    private authService: AuthService,
    private router:      Router
  ) {}

  ngOnInit(): void {
    if (this.authService.estaAutenticado()) {
      this.router.navigate(['/usuarios']);
      return;
    }

    this.loginForm = this.fb.group({
      username: ['', [
        Validators.required,        
        Validators.minLength(3)     
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(3)
      ]]
    });
  }

  get f() { return this.loginForm.controls; }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.cargando     = true;
    this.errorMensaje = '';

    this.authService.login(
      this.loginForm.value.username,
      this.loginForm.value.password
    ).subscribe({
      next: () => {
        this.router.navigate(['/usuarios']);
      },
      error: (err) => {
        this.errorMensaje = err.error?.mensaje || 'Usuario o contraseña incorrectos';
        this.cargando = false;
      }
    });
  }

  toggleMostrarPass(): void {
    this.mostrarPass = !this.mostrarPass;
  }
}