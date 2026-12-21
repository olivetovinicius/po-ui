import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { PoPageDynamicSearchLiterals, PoPageDynamicSearchFilters } from '@po-ui/ng-templates';

import { 
  PoTableLiterals, PoPageAction, PoDialogService, PoNotificationService,
  PoTableColumn, PoSelectOption, PoModalComponent, PoTableComponent, PoModalAction, PoDynamicFormField
} from '@po-ui/ng-components';

import { Fornecedor } from './shared/interfaces/fornecedor'
import { Fornecedores } from './shared/interfaces/fornecedores'
import { FornecedorService } from './shared/services/fornecedor'

@Component({
  selector: 'app-cadastro',
  imports: [
    SharedModule
  ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {
  constructor (
    private fornecedorService: FornecedorService,
    private poDialog: PoDialogService,
    private poNotificationService: PoNotificationService
  ) {
    
  }
}
