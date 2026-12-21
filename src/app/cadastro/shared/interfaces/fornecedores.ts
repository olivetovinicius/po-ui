import { Fornecedor } from './fornecedor';

export interface Fornecedores {
    items: Array<Fornecedor>;
    hasNext: boolean;
    remainingRecords: number;
}