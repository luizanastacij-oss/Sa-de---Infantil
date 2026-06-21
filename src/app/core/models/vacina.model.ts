export interface Vacina {
 
  nome: string;
  dataAplicacao?: string;  
  status: 'APLICADA' | 'ATRASADA' | 'PENDENTE'; 
  dataPrevista?: string; 
  descricao: string;  
  faixaEtariaRecomendada: string;
}

export interface VacinaHistorico {
  vacina: string;
  dataAplicacao: string;
  nomeDependente: string;
  lote: string;
  posto?: string;         
  profissional?: string;  
  enderecoPosto?: string;
}