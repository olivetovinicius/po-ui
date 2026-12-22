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
      action: this.modelFornecedor.bind(this, 3),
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

  formFields: Fornecedor = {
    tipo: "",
    cpf: "",
    codigo: "",
    loja: "",
    nomecompleto: "",
    nome: "",
    endereco: "",
    estado: "",
    municipio: "",
    codmun: "",
    ddd: "",
    fone: "",
    email: "",
    codpais: "",
    iss: "",
    conta: "",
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
      action: this.modelFornecedor.bind(this, 1),
      icon: 'po-icon-eye',
      separator: true
    },
    {
      label: 'Alterar',
      action: this.modelFornecedor.bind(this, 4),
      icon: 'po-icon-edit',
      separator: true
    },
    {
      label: 'Excluir',
      action: this.confirmaExclusao.bind(this),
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

  tituloModel: string = ''
  fields: Array<PoDynamicFormField> = [] 
  confirm: any 

  close: PoModalAction = {
    action: () => {
      this.poModal.close();
    },
    label: 'Fechar',
    danger: true
  }; 

  private modelFornecedor(option: number, row?: any) {
    let formInclui: Fornecedor = {
      tipo: "",
      cpf: "",
      codigo: "",
      loja: "",
      nomecompleto: "",
      nome: "",
      endereco: "",
      estado: "",
      municipio: "",
      codmun: "",
      ddd: "",
      fone: "",
      email: "",
      codpais: "",
      iss: "",
      conta: "",
    } 
    let isDisable = option == 3 ? false : true
    let id = option == 3 ? '' : row.codigo + row.loja

    this.tituloModel = option == 1 ? 'Visualizar' : option == 3 ? 'Inclui' : 'Altera'  + ' Fornecedor'
    this.formFields = option == 3 ? formInclui : row
    
    this.confirm = option != 1 ? {
      action: () => {
        this.gravaFornecedor(option,id);
      },
      label: 'Salvar'
    } : {}; 
    
    this.fields = [
      { property: 'tipo', label: 'Tipo', gridColumns: 10, maxLength: 1, options: this.tipoOptions, disabled: isDisable },
      { property: 'cpf', label: 'Documento', gridColumns: 3, maxLength: 14, disabled: isDisable },
      { property: 'codigo', label: 'Código', gridColumns: 3, maxLength: 9, disabled: true },
      { property: 'loja', label: 'Loja', gridColumns: 3, maxLength: 4, disabled: isDisable  },
      { property: 'nomecompleto', label: 'Nome', gridColumns: 3, maxLength: 40, disabled: false },
      { property: 'nome', label: 'Razão', gridColumns: 3, maxLength: 20, disabled: false },
      { property: 'endereco', label: 'Endereço', gridColumns: 3, maxLength: 40, disabled: false },
      { property: 'estado', label: 'Estado', gridColumns: 3, maxLength: 2, disabled: false },
      { property: 'municipio', label: 'Município', gridColumns: 3, maxLength: 60, disabled: false },
      { property: 'codmun', label: 'Cod. Mun.', gridColumns: 3, maxLength: 5, disabled: false },
      { property: 'ddd', label: 'DDD', gridColumns: 3, maxLength: 3, disabled: false },
      { property: 'fone', label: 'Fone', gridColumns: 3, maxLength: 50, disabled: false },
      { property: 'email', label: 'e-mail', gridColumns: 3, maxLength: 30, disabled: false },
      { property: 'codpais', label: 'Cod. País', gridColumns: 3, maxLength: 5, disabled: false },
      { property: 'iss', label: 'ISS', gridColumns: 3, maxLength: 1, disabled: false },
      { property: 'conta', label: 'Conta', gridColumns: 3, maxLength: 20, disabled: false },
    ] 

    this.poModal.open(); 
  }

  onSuccessSave(id: string, event: number): void {
    let msg: string = '';  
    this.isOverlayHidden = true;
    
    switch (event) {
      case 3:
        msg = 'Fornecedor incluído com sucesso' 
        this.poModal.close();
        break;
      case 4:
        msg = 'Fornecedor ' + id + ' alterado com sucesso'         
        this.poModal.close();
        break;
      case 5:
        msg = 'Fornecedor ' + id + ' excluído com sucesso'
        break; 
    }  
    this.poNotificationService.success(msg);
    this.getFornecedores(this.page, this.filters[1].initValue, this.filtros);
  }

  onErrorSave(error: any, event: number): void {
    let msg: string = '';
    let cError: string = '';
    this.isOverlayHidden = true; 
    
    if (error && error.error.errorMessage) {
      cError = error.error.errorMessage; 
    }

    switch (event) {
      case 3:
        msg = 'Falha ao incluir fornecedor ' + cError 
        break;
      case 4:
        msg = 'Falha ao alterar fornecedor ' + cError
        break;
      case 5:
        msg = 'Falha ao excluir fornecedor ' + cError
        break; 
    } 
    this.poNotificationService.error(msg);
  }

  async gravaFornecedor(option: number, id: string) {   
    this.isOverlayHidden = false;   

    this.fornecedorService.gravaFornecedor(option,JSON.parse(JSON.stringify(this.formFields)),id).subscribe({
      next: response => this.onSuccessSave(id,option),
      error: error => this.onErrorSave(error,option)
    }); 
  } 

  confirmaExclusao(row: any) {
    let confirmTitle: string = 'Excluir Fornecedor'
    let confirmMsg: string = 'Deseja excluir o fornecedor?' 
    
    this.poDialog.confirm({
      title: confirmTitle,
      message: confirmMsg,
      confirm: () => this.excluiFornecedor(row)
    }); 
  }

  excluiFornecedor(row: any) {  
    let id: string = row.codigo + row.loja
    this.fornecedorService.deleteFornecedor(id).subscribe({
      next: (response) => this.onSuccessSave(id, 5),
      error: error => this.onErrorSave(error, 5)
    });
  }
}
