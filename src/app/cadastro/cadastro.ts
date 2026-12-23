import { Component } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatCardModule, MatCardHeader } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Cliente } from './cliente';
import { ClienteService } from '../cliente.service';

@Component({
  imports: [
    FlexLayoutModule,
    MatCardModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCardHeader,
  ],
  selector: 'app-cadastro',
  styleUrl: './cadastro.scss',
  templateUrl: './cadastro.html',
  standalone: true,
})
export class Cadastro {
  cliente: Cliente = Cliente.newCliente();

  constructor(private clienteService: ClienteService) {}

  salvar() {
    this.clienteService.salvar(this.cliente);
  }

  atualizar() {
    this.clienteService.atualizar(this.cliente);
  }

  limpar() {
    this.cliente = Cliente.newCliente();
  }
}
