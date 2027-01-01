import { Component, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatCardModule, MatCardHeader } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Cliente } from './cliente';
import { ClienteService } from '../cliente.service';
import { ActivatedRoute } from '@angular/router';
import { Query } from '@angular/core';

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
export class Cadastro implements OnInit {
  cliente: Cliente = Cliente.newCliente();

  constructor(
    private clienteService: ClienteService,
    private router: ActivatedRoute
  ) {}
  ngOnInit(): void {
    const id = this.router.snapshot.params['id'];
    
  }

  salvar() {
    this.clienteService.salvar(this.cliente);
  }

  limpar() {
    this.cliente = Cliente.newCliente();
  }
}
