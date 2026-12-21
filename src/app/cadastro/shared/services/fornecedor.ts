import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http'
import { PoTableColumn, PoTableColumnLabel } from '@po-ui/ng-components'
import { from as Observable } from 'rxjs'
import { Fornecedor } from '../interfaces/fornecedor'
import { Fornecedores } from '../interfaces/fornecedores';

const API = 'http://10.108.0.143:8084/html-protheus/rest/po-ui/v1/fornecedor'
@Injectable({
  providedIn: 'root',
})

export class FornecedorService {
  constructor () {

  }
}
