import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { CadastroComponent } from './cadastro.component';

describe('CadastroComponent', () => {
  let component: CadastroComponent;
  let fixture: ComponentFixture<CadastroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [CadastroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('form should be invalid when empty', () => {
    expect(component.cadastroForm.valid).toBeFalsy();
  });

  it('form should be valid when all fields are filled', () => {
    component.cadastroForm.setValue({
      nome: 'Maria',
      email: 'maria@email.com',
      telefone: '123456789',
      senha: '123456',
      tipoUsuario: 'aluno',
      endereco: 'Rua das Flores, 123'
    });

    expect(component.cadastroForm.valid).toBeTruthy();
  });
});
