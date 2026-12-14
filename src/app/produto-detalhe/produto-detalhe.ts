import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Produto, ProdutoItem } from '../produto';

@Component({
  selector: 'app-produto-detalhe',
  imports: [RouterLink],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.scss'
})
export class ProdutoDetalhe implements OnInit {
  private route = inject(ActivatedRoute);
  private produtoService = inject(Produto);
  produto = signal<ProdutoItem | undefined>(undefined);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produtoService.obterPorId(id).subscribe(dados => {
      this.produto.set(dados);
    });
  }
}