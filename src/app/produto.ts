import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProdutoItem {
  id: number;
  nome: string;
  marca: string;
  descricao: string;
  preco: number;
  foto: string;
  quantidade: number;
}

@Injectable({
  providedIn: 'root'
})
export class Produto {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/produtos';

  obterTodos(): Observable<ProdutoItem[]> {
    return this.http.get<ProdutoItem[]>(this.url);
  }

  obterPorId(id: number): Observable<ProdutoItem> {
    return this.http.get<ProdutoItem>(`${this.url}/${id}`);
  }
}