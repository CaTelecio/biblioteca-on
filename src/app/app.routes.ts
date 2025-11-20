import { Routes } from '@angular/router';
import { CadastroComponent } from './cadastro/cadastro.component';
import { SobreComponent } from './sobre/sobre.component';
import { LoginComponent } from './login/login.component';
import { LivrosComponent } from './livros/livros.component'; // <-- novo nome aqui

export const routes: Routes = [
  { path: 'cadastro', component: CadastroComponent },
  { path: 'sobre', component: SobreComponent },
  { path: 'login', component: LoginComponent },
  { path: 'livros', component: LivrosComponent }, 
  { path: '**', redirectTo: 'livros' } 
];
