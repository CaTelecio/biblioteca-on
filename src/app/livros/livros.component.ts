import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-livros',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule,  MatListModule],
  templateUrl: './livros.component.html',
  styleUrl: './livros.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LivrosComponent { 

  constructor(public authService: AuthService) {}

  livros = [
    {
      titulo: 'Dom Casmurro',
      autor: 'Machado de Assis',
      descricao: 'Um clássico da literatura brasileira.',
      imagem: 'https://m.media-amazon.com/images/I/61Z2bMhGicL._AC_UF1000,1000_QL80_DpWeblab_.jpg'
    },
    {
      titulo: '1984',
      autor: 'George Orwell',
      descricao: 'Sobre um regime totalitário.',
      imagem: 'https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg'
    },
    {
      titulo: 'O Pequeno Príncipe',
      autor: 'Antoine de Saint-Exupéry',
      descricao: 'Uma história tocante e filosófica.',
      imagem: 'https://m.media-amazon.com/images/I/71LJ4k-k9hL.jpg'
    },
    {
      titulo: 'Hamlet',
      autor: 'William Shakespeare',
      descricao: 'Trajetória do príncipe da Dinamarca.',
      imagem: 'https://m.media-amazon.com/images/S/aplus-media-library-service-media/6f330d41-2d0a-43fa-92ba-f2cc14fdfbd7.__CR0,0,970,600_PT0_SX970_V1___.png'
    },
    {
      titulo: 'Dom Quixote',
      autor: 'Miguel de Cervantes',
      descricao: 'As aventuras de Dom Quixote.',
      imagem: 'https://m.media-amazon.com/images/I/51a+t6XaYZS._AC_UF1000,1000_QL80_.jpg'
    },
    {
      titulo: 'Memórias póstumas de Brás',
      autor: 'Machado de Assis',
      descricao: 'Romance filosófico, e humor crítico.',
      imagem: 'https://m.media-amazon.com/images/I/815u+SBDpJL._AC_UF1000,1000_QL80_.jpg'
    },
    {
      titulo: 'Orgulho e Preconceito',
      autor: 'Jane Austen',
      descricao: 'Descobrindo o verdadeiro valor.',
      imagem: 'https://m.media-amazon.com/images/I/719esIW3D7L._AC_UF1000,1000_QL80_.jpg'
    },
    {
      titulo: 'O corvo',
      autor: 'Edgar Allan Poe',
      descricao: 'Um poema muito influente.',
      imagem: 'https://m.media-amazon.com/images/I/91GKn4g3fML.jpg'
    },
    {
      titulo: ' Moby Dick',
      autor: 'Hermann Melville',
      descricao: 'Romances da literatura americana.',
      imagem: 'https://m.media-amazon.com/images/I/718FCAItd+L._AC_UF1000,1000_QL80_.jpg'
    },
    {
      titulo: 'Cem anos de solidão',
      autor: 'abriel García Márquez',
      descricao: 'Solidão, destino e ciclos históricos.',
      imagem: 'https://m.media-amazon.com/images/I/817esPahlrL.jpg'
    },
  ];

  favoritos: any[] = [];
  mostrarFavoritos = false;
  mostrarLeitura = false;

  favoritarLivro(livro: any) {
    if (!this.authService.isLoggedIn()) {
      alert('Você precisa estar logado para favoritar um livro.');
      return;
    }
  
    const jaFavoritado = this.favoritos.find(f => f.titulo === livro.titulo);
    if (!jaFavoritado) {
      this.favoritos.push(livro);
      alert(`Livro favoritado: ${livro.titulo}`);
    } else {
      alert(`O livro "${livro.titulo}" já está nos favoritos.`);
    }
  }

  removerFavorito(livro: any) {
    this.favoritos = this.favoritos.filter(f => f.titulo !== livro.titulo);
  }

  listaDeLeitura: any[] = [];

selecionarLivro(livro: any) {
  if (!this.authService.isLoggedIn()) {
    alert('Você precisa estar logado para adicionar à lista de leitura.');
    return;
  }

  const jaSelecionado = this.listaDeLeitura.find(l => l.titulo === livro.titulo);
  if (!jaSelecionado) {
    this.listaDeLeitura.push(livro);
    alert(`Livro adicionado à lista de leitura: ${livro.titulo}`);
  } else {
    alert(`O livro "${livro.titulo}" já está na lista de leitura.`);
  }
}


removerDaLeitura(livro: any) {
  this.listaDeLeitura = this.listaDeLeitura.filter(l => l.titulo !== livro.titulo);
}

baixarTodos() {
  alert('Baixando todos os livros selecionados!');
  }
  logout() {
    this.authService.logout();
    alert('Você saiu da sua conta.');
  }
  
}
