import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  static REPO_CLIENTES = '_CLIENTES';
  constructor() {}
  salvar(cliente: Cliente) {
    const storage = this.obterStorage();
    storage.push(cliente);
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage));
  }

  pesquisarClientes(nome: string): Cliente[] {
    const filtro = nome.trim().toLowerCase();
    return this.obterStorage().filter((cliente) =>
      (cliente.nome ?? '').toLowerCase().includes(filtro),
    );
  }

  private obterStorage(): Cliente[] {
    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES);
    if (repositorioClientes) {
      const clientes: unknown = JSON.parse(repositorioClientes);
      if (Array.isArray(clientes)) {
        return clientes;
      }
      if (clientes && typeof clientes === 'object' && Object.keys(clientes).length === 0) {
        const clientesVazios: Cliente[] = [];
        localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientesVazios));
        return clientesVazios;
      }
      throw new Error('O armazenamento local de clientes contém dados inválidos.');
    }
    const clientes: Cliente[] = [];
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));

    return clientes;
  }
}
