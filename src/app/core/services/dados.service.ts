import { Injectable } from '@angular/core';
import { Campanha } from '../models/campanha.model';
import { VacinaHistorico } from '../models/vacina.model';
import { Responsavel, Crianca } from '../models/crianca.model';

@Injectable({
  providedIn: 'root'
})
export class DadosService {

  constructor() {}

  getCampanhas(): Campanha[] {
    return [
      { 
        titulo: 'Campanha Nacional de Multivacinação', 
        descricao: 'Atualize a caderneta de vacinação de crianças e adolescentes menores de 15 anos.',
        publicoAlvo: 'Crianças e adolescentes menores de 15 anos',
        validade: '30/09/2026'
      },
      { 
        titulo: 'Campanha contra Influenza (Gripe)', 
        descricao: 'Proteja os pequenos contra as variantes de inverno da gripe.',
        publicoAlvo: 'Crianças de 6 meses a menores de 6 anos',
        validade: '30/09/2026'
      }
    ];
  }

  getResponsaveis(): Responsavel[] {
    return [
      { 
        nome: 'Fernanda Silva', 
        tipo: 'Principal', 
        email: 'fernanda.silva@email.com', 
        telefone: '(11) 99999-1234', 
        parentesco: 'Mãe' 
      },
      { 
        nome: 'Carlos Silva', 
        tipo: 'Secundário', 
        email: 'carlos.silva@email.com', 
        telefone: '(11) 99999-5678', 
        parentesco: 'Pai' 
      }
    ];
  }

  getCriancas(): Crianca[] {
    return [
      { id: 1, nome: 'Arthur Silva', idade: '2 anos' },
      { id: 2, nome: 'Beatriz Silva', idade: '5 anos' }
    ];
  }

  getHistorico(): VacinaHistorico[] {
    return [
      // ================= HISTÓRICO DO ARTHUR =================
      {
        nomeDependente: 'Arthur Silva',
        vacina: 'Hepatite B',
        dataAplicacao: '20/02/2024',
        lote: 'HB12345',
        posto: 'UBS Jd. Paulista - Unidade MASP',
        profissional: 'Dr. Alessandro Silva (Coren-SP 456.789)',
        enderecoPosto: 'Alameda Santos, 1020 (Próximo à Av. Paulista, 1000)'
      },
      {
        nomeDependente: 'Arthur Silva',
        vacina: 'Pentavalente',
        dataAplicacao: '20/04/2024',
        lote: 'PV67890',
        posto: 'UBS Centro - Ambulatório Paulista',
        profissional: 'Enfª. Mariana Souza (Coren-SP 123.456)',
        enderecoPosto: 'Rua Itapeva, 500 (Próximo à Av. Paulista, 1000)'
      },
      {
        nomeDependente: 'Arthur Silva',
        vacina: 'Pneumocócica 10',
        dataAplicacao: '20/04/2024',
        lote: 'PN54321',
        posto: 'UBS Jd. Paulista - Unidade MASP',
        profissional: 'Dr. Alessandro Silva (Coren-SP 456.789)',
        enderecoPosto: 'Alameda Santos, 1020 (Próximo à Av. Paulista, 1000)'
      },

      // ================= HISTÓRICO DA BEATRIZ =================
      {
        nomeDependente: 'Beatriz Silva',
        vacina: 'Tríplice Viral (SCR)',
        dataAplicacao: '15/05/2024',
        lote: 'TV98765',
        posto: 'UBS Jd. Paulista - Unidade MASP',
        profissional: 'Enfª. Rosana Mendes (Coren-SP 234.891)',
        enderecoPosto: 'Alameda Santos, 1020 (Próximo à Av. Paulista, 1000)'
      },
      {
        nomeDependente: 'Beatriz Silva',
        vacina: 'Febre Amarela',
        dataAplicacao: '12/08/2024',
        lote: 'FA45612',
        posto: 'UBS Centro - Ambulatório Paulista',
        profissional: 'Dr. Alessandro Silva (Coren-SP 456.789)',
        enderecoPosto: 'Rua Itapeva, 500 (Próximo à Av. Paulista, 1000)'
      },
      {
        nomeDependente: 'Beatriz Silva',
        vacina: 'Influenza (Gripe)',
        dataAplicacao: '10/05/2026',
        lote: 'INF7789',
        posto: 'UBS Jd. Paulista - Unidade MASP',
        profissional: 'Enfª. Rosana Mendes (Coren-SP 234.891)',
        enderecoPosto: 'Alameda Santos, 1020 (Próximo à Av. Paulista, 1000)'
      }
    ];
  }
}