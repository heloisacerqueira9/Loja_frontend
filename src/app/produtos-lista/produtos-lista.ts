import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Produto, ProdutoItem } from '../produto';

@Component({
  selector: 'app-produtos-lista',
  imports: [RouterLink],
  templateUrl: './produtos-lista.html',
  styleUrl: './produtos-lista.scss'
})
export class ProdutosLista implements OnInit {
  private produtoService = inject(Produto);
  produtos = signal<ProdutoItem[]>([]);

  ngOnInit(): void {
    this.produtoService.obterTodos().subscribe(dados => {
      this.produtos.set(dados);
    });
  }
}