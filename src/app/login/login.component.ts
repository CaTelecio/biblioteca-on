// import { Component } from '@angular/core';
// import {ChangeDetectionStrategy} from '@angular/core';
// import {MatFormFieldModule} from '@angular/material/form-field';
// import {MatIconModule} from '@angular/material/icon';
// import {MatInputModule} from '@angular/material/input';
// import {MatRadioModule} from '@angular/material/radio';
// import {MatSelectModule} from '@angular/material/select';
// import {MatCheckboxModule} from '@angular/material/checkbox';
// import {FormsModule, ReactiveFormsModule, FormBuilder, FormGroup} from '@angular/forms';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [MatCheckboxModule,MatFormFieldModule, MatInputModule, MatIconModule,MatSelectModule,MatRadioModule,FormsModule, ReactiveFormsModule],
//   changeDetection: ChangeDetectionStrategy.OnPush,
//   templateUrl: './login.component.html',
//   styleUrl: './login.component.css'
// })
// export class LoginComponent{
//   loginForm: FormGroup;

//   constructor(private fb: FormBuilder) {
//     this.loginForm = this.fb.group({
//       nome: [''],
//       email: [''],
//       telefone: [''],
//       endereco: [''],
//       tipoAnimal: [''],
//       receberInfo: [false]
//     });
//   }

//   onSubmit(): void {
//     if (this.loginForm.valid) {
//       console.log('Dados do Formulário:', this.loginForm.value);
//       alert('Cadastro enviado com sucesso!');
//       this.loginForm.reset();
//     } else {
//       alert('Por favor, preencha todos os campos corretamente.');
//     }
//   }

// }

import { Component } from '@angular/core';
import { ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

// Angular Material Modules
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public authService: AuthService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      usuario: ['', Validators.required],
      senha: ['', Validators.required],
      lembrar: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
    const { usuario, senha } = this.loginForm.value;

    if (this.authService.login(usuario, senha)) {
      alert('Login realizado com sucesso!');
      
      this.router.navigate(['/livros.component.html']);

    } else {
      alert('Usuário ou senha inválidos.');
    }

    this.loginForm.reset();
  } else {
    alert('Por favor, preencha o nome de usuário e a senha.');
    }
  }

  ngOnInit() {
    setTimeout(() => {
      this.cdr.detectChanges()
    }, 0);
  }
}