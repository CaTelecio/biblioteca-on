import { Component } from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatRadioModule} from '@angular/material/radio';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {FormsModule, ReactiveFormsModule, FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [MatCheckboxModule,MatFormFieldModule, MatInputModule, MatIconModule,MatSelectModule,MatRadioModule,FormsModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']

})
export class CadastroComponent {

  cadastroForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.cadastroForm = this.fb.group({
      nome: [''],
      email: [''],
      telefone: [''],
      endereco: [''],
      receberInfo: [false]
    });
  }

  onSubmit(): void {
    if (this.cadastroForm.valid) {
      console.log('Dados do Formulário:', this.cadastroForm.value);
      alert('Cadastro enviado com sucesso!');
      this.cadastroForm.reset();
    } else {
      alert('Por favor, preencha todos os campos corretamente.');
    }
  }


}
