import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss']
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  cargando = false;
  errorMsg = '';
  exitoMsg = '';
  mostrarModal = false; 
  modoEdicion = false;
  idEditando = 0;
  usuarioForm!: FormGroup;
  usuarioActual: any;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private usuariosService: UsuariosService
  ) {}

  ngOnInit(): void {
    this.usuarioActual = this.authService.getUsuario();
    this.initForm();
    this.cargarUsuarios();
  }

  initForm(): void {
    this.usuarioForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: [''],
      lduser: [null]
    });
  }

  get f() { return this.usuarioForm.controls; }

  cargarUsuarios(): void {
    this.cargando = true;
    this.usuariosService.getAll().subscribe({
      next: (res: any) => { this.usuarios = res.usuarios; this.cargando = false; },
      error: () => { this.errorMsg = 'Error al cargar'; this.cargando = false; }
    });
  }

  abrirAgregar(): void {
    this.modoEdicion = false;
    this.usuarioForm.reset();
    this.mostrarModal = true;
  }

  abrirEditar(u: any): void {
  this.modoEdicion = true;
  // IMPORTANTE: Asegúrate de que el campo en tu base de datos se llame 'login_id'
  this.idEditando = u.login_id; 
  console.log('ID que se va a editar:', this.idEditando);
  
  this.usuarioForm.patchValue({
    username: u.username,
    password: '', // Dejamos la contraseña vacía por seguridad
    lduser: u.lduser
  });
  this.mostrarModal = true;
}

  cerrarModal(): void { this.mostrarModal = false; }
  cerrarSesion(): void { this.authService.logout(); }

  
  guardar(): void {
  // COMENTA O BORRA ESTA LÍNEA TEMPORALMENTE PARA PROBAR:
  // if (this.usuarioForm.invalid) return; 

  const datos = this.usuarioForm.value;
  
  // Si estamos editando y no pusiste contraseña, la quitamos del envío
  // para que el backend no intente cambiarla por algo vacío
  if (this.modoEdicion && !datos.password) {
    delete datos.password;
  }

  console.log('¡Botón Guardar presionado! Enviando datos:', datos);
  this.cargando = true;

  if (this.modoEdicion) {
    this.usuariosService.actualizar(this.idEditando, datos).subscribe({
  next: (res) => {
    console.log('Respuesta del servidor:', res);
    this.exitoMsg = '¡Actualizado con éxito!';
    
    this.cerrarModal(); // 1. Cerramos la ventanita
    this.cargarUsuarios(); // 2. ¡ESTO ES LO IMPORTANTE! Vuelve a traer los datos de la BD
    setTimeout(() => this.exitoMsg = '', 3000);
  },
  error: (err) => {
    this.errorMsg = 'Error al actualizar';
    this.cargando = false;
  }
});
  } else {
    // Lógica de agregar que ya te funciona
    this.usuariosService.agregar(datos).subscribe({
      next: () => {
        this.exitoMsg = 'Usuario creado con éxito ✅';
        this.cerrarModal();
        this.cargarUsuarios();
        setTimeout(() => this.exitoMsg = '', 3000);
      },
      error: (err) => {
        this.errorMsg = 'Error al crear el usuario';
        this.cargando = false;
      }
    });
  }
}
}