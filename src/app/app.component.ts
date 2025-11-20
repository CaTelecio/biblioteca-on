import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    MatSlideToggleModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatCardModule,
    MatMenuModule,
    CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Biblioteca Online';

  livros = [
    {
      titulo: 'A Menina que Roubava Livros',
      autor: 'Markus Zusak',
      descricao: 'Uma história emocionante ambientada na Segunda Guerra Mundial.',
      imagem: 'https://m.media-amazon.com/images/I/81eA+uCKczL._AC_UF894,1000_QL80_.jpg'
    },
    {
      titulo: '1984',
      autor: 'George Orwell',
      descricao: 'Um clássico distópico que alerta sobre regimes totalitários.',
      imagem: 'https://m.media-amazon.com/images/I/71kxa1-0zfL.jpg'
    },
    {
      titulo: 'O Pequeno Príncipe',
      autor: 'Antoine de Saint-Exupéry',
      descricao: 'Uma fábula poética sobre amor, perda e amizade.',
      imagem: 'https://m.media-amazon.com/images/I/81nMztAsAVL.jpg'
    },
    {
      titulo: 'Dom Casmurro',
      autor: 'Machado de Assis',
      descricao: 'Um dos maiores romances da literatura brasileira.',
      imagem: 'https://m.media-amazon.com/images/I/71YfRVZyEEL.jpg'
    }
  ];

  livrosFavoritos: any[] = [];

  constructor(private router: Router) {}

  selecionarLivro(livro: any) {
    alert(`Você selecionou o livro: ${livro.titulo}`);
  }

  favoritarLivro(livro: any) {
    if (!this.livrosFavoritos.includes(livro)) {
      this.livrosFavoritos.push(livro);
      alert('Livro adicionado aos favoritos: ${livro.titulo}');
    } else {
      alert('Livro já está nos favoritos.');
    }
  }

  // Autocomplete
  myControl = new FormControl('');
  options: string[] = ['Romance', 'Ficção', 'Clássico', 'Fantasia'];
  filteredOptions: Observable<string[]> | undefined;

  ngOnInit() {
    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || ''))
    );
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.options.filter(option =>
      option.toLowerCase().includes(filterValue)
    );
  }

  // Navegação entre páginas
  navegarCadastro() {
    this.router.navigate(['/cadastro']);
  }

  navegarSobre() {
    this.router.navigate(['/sobre']);
  }

  navegarLivros() {
    this.router.navigate(['/livros']);
  }

  navegarLogin() {
    this.router.navigate(['/login']);
  }
}
