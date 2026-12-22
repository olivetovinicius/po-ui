import { Fornecedor } from './../interfaces/fornecedor';
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http'
import { PoTableColumn, PoTableColumnLabel } from '@po-ui/ng-components'
import { Observable } from 'rxjs'
import { Fornecedores } from '../interfaces/fornecedores';

const API = 'http://10.108.0.143:8084/html-protheus/rest/po-ui/v1/fornecedor'
const headers = new HttpHeaders()
  .append('Cache-Control', 'no-cache')
  .append('Pragma', 'no-cache')
  .append('Expires', '0')
  .append('Content-Type', 'application/json')
  .append('Authorization', 'Basic ' + btoa('oliveto.totvs:t0tvs'))

@Injectable({
  providedIn: 'root',
})

export class FornecedorService {
  constructor (private httpClient: HttpClient) { }

  getFornecedores(page: number, pageSize: number, filter: { [x: string]: any; }): Observable<Fornecedores> {
    let cFilter = ""
    let sort = ""

    Object.keys(filter).forEach(element => {
      if (filter[element].toString().length > 0) {
        if (element === 'quantidade') {
          pageSize = filter[element]

          if (filter[element] === "Valor Inválido" || filter[element] === 0) {
            pageSize = 20
          }
        } else if (element === 'sort') {
          sort = filter[element]
        } else {
          cFilter += cFilter.length > 0 ? ' and ' : ''
          cFilter += element + " eq '" + filter[element] + "'"
        }
      }
    })

    const parameters = new HttpParams()
      .append('page', page ? page.toString() : '')
      .append('pageSize', pageSize ? pageSize.toString() : '')
      .append('filter', cFilter ? cFilter : '')
      .append('sort', sort)

    return this.httpClient.get<Fornecedores>(API, { headers: headers, params: parameters });
  }

  gravaFornecedor(option: number, body: Fornecedor, id?: string): Observable<Fornecedor> {
    if (option == 3) {
      return this.httpClient.post<Fornecedor>(API, body, { headers: headers });
    } else {
      delete body.tipo
      delete body.cpf
      delete body.codigo
      delete body.loja

      return this.httpClient.put<Fornecedor>(`${API}/${id}`, body, { headers: headers });
    }
  }

  deleteFornecedor(id: string): Observable<Fornecedor> {
    console.log(id)
    return this.httpClient.delete<Fornecedor>(`${API}/${id}`, { headers: headers })
  }

  getColumns(): Array<PoTableColumn> {
    return [
      {
        property: 'tipo',
        label: 'Tipo',
        type: 'label',
        labels: <Array<PoTableColumnLabel>> [
          { value: 'F', color: '#1679AB', label: 'Físico' },
          { value: 'J', color: '#436850', label: 'Jurídico' },
          { value: 'X', color: '#E5D283', label: 'Outros' },
        ]
      },
      { property: 'cpf', label: 'Documento', type:'string' },
      { property: 'codigo', label: 'Código', type:'string' },
      { property: 'loja', label: 'Loja', type:'string' },
      { property: 'nomecompleto', label: 'Nome', type:'string' },
      { property: 'nome', label: 'Razão', type:'string' },
      { property: 'endereco', label: 'Endereço', type:'string' },
      { property: 'estado', label: 'Estado', type:'string' },
      { property: 'municipio', label: 'Município', type:'string' },
      { property: 'codmun', label: 'Cod. Mun.', type:'string' },
      { property: 'ddd', label: 'DDD', type:'string' },
      { property: 'fone', label: 'Fone', type:'string' },
      { property: 'email', label: 'e-mail', type:'string' },
      { property: 'codpais', label: 'Cod. País', type:'number' },
      { property: 'iss', label: 'ISS', type:'string' },
      { property: 'conta', label: 'Conta', type:'string' }
    ]
  }

  getFornTipo() {
    return [
      { value: 'F', label: 'Físico' },
      { value: 'J', label: 'Jurídico' },
      { value: 'X', label: 'Outros' }
    ]
  }

  getSortOptions() {
    return [
      { value: 'cpf', label: 'Documento' },
      { value: 'codigo', label: 'Código' },
      { value: 'loja', label: 'Loja' },
      { value: 'nomecompleto', label: 'Nome' },
      { value: 'nome', label: 'Razão' },
      { value: 'endereco', label: 'Endereço' },
      { value: 'estado', label: 'Estado' },
      { value: 'municipio', label: 'Município' },
      { value: 'codmun', label: 'Cod. Mun.'},
      { value: 'ddd', label: 'DDD' },
      { value: 'fone', label: 'Fone' },
      { value: 'email', label: 'e-mail' },
      { value: 'codpais', label: 'Cod. País' },
      { value: 'iss', label: 'ISS' },
      { value: 'conta', label: 'Conta' },
    ];
  }

  getPageOptions() {
    return {
      filters: [
        { property: 'quantidade', initValue: 20 }
      ],
      keepFilters: true
    }
  }
}
