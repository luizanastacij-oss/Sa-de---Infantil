import { Vacina } from './vacina.model'; // Garanta que essa importação exista se você usar o tipo Vacina aqui

export interface Crianca {
  id: number;
  nome: string;
  idade: string;
  vacinas?: Vacina[]; 
}

export interface Responsavel {
  nome: string;
  tipo: string;
  email: string;
  telefone: string;
  parentesco: string;
} 