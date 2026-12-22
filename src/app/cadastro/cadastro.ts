import { Component, ViewChild } from '@angular/core';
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
  @ViewChild(PoModalComponent, { static: true }) poModal!: PoModalComponent;
  @ViewChild(PoTableComponent, { static: true }) poTable!: PoTableComponent;

  quickSeachWidth: number = 3;
  hideCloseDisclaimers: Array<string> = ['quantidade']
  page = 1;
  isLoading = false;
  hasNextPage = false;
  qtdTotalFornecedores = 0;
  filtros: {[x: string]: any} = {}
  private tipoOptions: Array<PoSelectOption> = []
  private sortOptions: Array<PoSelectOption> = []
  isOverlayHidden = true;
  textoQuantidadeTotal: string = '';
  fornecedorColumns: Array<PoTableColumn> = [];

  constructor (
    private fornecedorService: FornecedorService,
    private poDialog: PoDialogService,
    private poNotificationService: PoNotificationService
  ) { }

  public filters: Array<PoPageDynamicSearchFilters> = [];

  public readonly pageActions: Array<PoPageAction> = [
    {
      label: 'Incluir',
      //action: this.modelFornecedor.bind(this, 3),
      icon: 'po-icon-plus',
      separator: true
    }
  ];

  readonly literals: PoPageDynamicSearchLiterals = {
    filterConfirmLabel: 'Aplicar',
    filterTitle: 'Filtro avançado',
    quickSearchLabel: 'Valor pesquisado',
    searchPlaceholder: 'Documento',
    disclaimerGroupTitle: 'Filtros pesquisados',
    filterCancelLabel: 'Cancelar'
  }

  readonly tableliterals: PoTableLiterals = {
    loadMoreData: 'Listar mais fornecedores',
    loadingData: 'Processando',
    noColumns: 'Sem colunas',
    noData: 'Sem dados',
    seeCompleteSubtitle: 'Mostrar legenda completa',
    completeSubtitle: 'Todas legendas'
  };

  ngOnInit() {
    this.tipoOptions = this.fornecedorService.getFornTipo();
    this.sortOptions = this.fornecedorService.getSortOptions();
    this.fornecedorColumns = this.fornecedorService.getColumns();

    this.filters = [
      { property: 'quantidade', label: 'Linhas', gridColumns: 3, type: 'number', required: true, showRequired: true },
      { property: 'sort', label: 'Ordenar por', gridColumns: 3, options: this.sortOptions },
      { property: 'tipo', label: 'Tipo', gridColumns: 10, options: this.tipoOptions },
      { property: 'cpf', label: 'Documento', gridColumns: 3 },
      { property: 'codigo', label: 'Código', gridColumns: 3 },
      { property: 'loja', label: 'Loja', gridColumns: 3 },
      { property: 'nomecompleto', label: 'Nome', gridColumns: 3 },
      { property: 'nome', label: 'Razão', gridColumns: 3 },
      { property: 'endereco', label: 'Endereço', gridColumns: 3 },
      { property: 'estado', label: 'Estado', gridColumns: 3 },
      { property: 'municipio', label: 'Município', gridColumns: 3 },
      { property: 'codmun', label: 'Cod. Mun.', gridColumns: 3 },
      { property: 'ddd', label: 'DDD', gridColumns: 3 },
      { property: 'fone', label: 'Fone', gridColumns: 3 },
      { property: 'email', label: 'e-mail', gridColumns: 3 },
      { property: 'codpais', label: 'Cod. País', gridColumns: 3 },
      { property: 'iss', label: 'ISS', gridColumns: 3 },
      { property: 'conta', label: 'Conta', gridColumns: 3 },
    ];
  }

  onLoadFields() {
    return this.fornecedorService.getPageOptions();
  }

  fornecedores: Fornecedores = {
    items: [],
    hasNext: false,
    remainingRecords: 0
  }

  onSuccessFornecedores(fornecedores: Fornecedores) {
    if (this.fornecedores.items.length === 0 || this.page === 1) {
      this.fornecedores = fornecedores;
      this.fornecedores.items = this.fornecedores.items.map(fornecedor => ({
        ...fornecedor
      }));
    } else {
      this.fornecedores.items = this.fornecedores.items.concat(fornecedores.items);
      this.fornecedores.items = this.fornecedores.items.map(fornecedor => ({
        ...fornecedor
      }));
    }
    this.qtdTotalFornecedores = this.fornecedores.items.length;
    this.textoQuantidadeTotal = `Mostrando ${this.qtdTotalFornecedores} de ${this.qtdTotalFornecedores+fornecedores.remainingRecords}`;
    this.hasNextPage = fornecedores.hasNext;
    this.isLoading = false;
  }

  onErrorOwners(error: any) {
    this.poNotificationService.error(error);
    this.isLoading = false;
  }

  public readonly tableActions: Array<PoPageAction> = [
    {
      label: 'Visualizar',
      //action: this.modelFornecedor.bind(this, 1),
      icon: 'po-icon-eye',
      separator: true
    },
    {
      label: 'Alterar',
      //action: this.modelFornecedor.bind(this, 4),
      icon: 'po-icon-edit',
      separator: true
    },
    {
      label: 'Excluir',
      //action: this.confirmaExclusao.bind(this),
      icon: 'po-icon-delete',
      separator: true
    }
  ];
  
  private getFornecedores(page: number, pageSize: number, filter: any) {
    this.isLoading = true;
    this.fornecedorService.getFornecedores(page, pageSize, filter).subscribe({
      next: (fornecedores: Fornecedores) => this.onSuccessFornecedores(fornecedores),
      error: (error: any) => this.onErrorOwners(error)
    })
  }

  showMore(): void {
    this.page += 1;
    this.getFornecedores(this.page, this.filters[1].initValue, this.filtros);
  }

  onAdvancedSearch(filter: any) {
    this.page = 1;
    this.filtros = filter;
    this.getFornecedores(this.page, this.filters[1].initValue, filter);
  }

  onChangeDisclaimers(disclaimers: any[]) {
    const filter: {[x: string]: any} = {};

    disclaimers.forEach(item => {
      filter[item.property] = item.value
    });

    this.filtros = filter;
    this.getFornecedores(this.page, this.filters[1].initValue, filter);
  }

  onQuickSearch(filter: any) {
    this.page = 1;
    this.filtros = { cpf: filter };
    this.getFornecedores(this.page, this.filters[1].initValue, { cpf: filter });
  }
}
