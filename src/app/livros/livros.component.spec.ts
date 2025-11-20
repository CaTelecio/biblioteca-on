import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LivrosComponent } from './livros.component';

describe('LivrosComponent', () => {
  let component: LivrosComponent;
  let fixture: ComponentFixture<LivrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivrosComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LivrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve ter uma lista de livros', () => {
    expect(component.livros.length).toBeGreaterThan(0);
  });

  it('deve exibir título e autor do primeiro livro', () => {
    const primeiroLivro = component.livros[0];
    expect(primeiroLivro.titulo).toBeDefined();
    expect(primeiroLivro.autor).toBeDefined();
  });
});
