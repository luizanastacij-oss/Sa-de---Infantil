import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  heartHalfOutline, logOutOutline, megaphoneOutline, shieldCheckmarkOutline, 
  snowOutline, calendarClearOutline, chevronForwardOutline, peopleOutline, 
  createOutline, personCircleOutline, happyOutline, personOutline, addOutline, 
  calendarNumberOutline, closeOutline
} from 'ionicons/icons';

import { DadosService } from '../core/services/dados.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class Tab1Page implements OnInit {
  campanhas: any[] = [];
  dependentes: any[] = [];
  historico: any[] = [];

  // Controle do Modal de Novo Dependente
  isModalDependenteOpen = false;
  novoDependente = {
    nome: '',
    idade: ''
  };

  constructor(private dadosService: DadosService, private router: Router) {
    addIcons({ 
      heartHalfOutline, logOutOutline, megaphoneOutline, shieldCheckmarkOutline, 
      snowOutline, calendarClearOutline, chevronForwardOutline, peopleOutline, 
      createOutline, personCircleOutline, happyOutline, personOutline, addOutline, 
      calendarNumberOutline, closeOutline 
    });
  }

  ngOnInit() {
    this.campanhas = this.dadosService.getCampanhas() || [];
    this.dependentes = this.dadosService.getCriancas() || [];
    this.historico = this.dadosService.getHistorico() || [];
  }

  irParaDetalhesCampanha(index: number) {
    this.router.navigate(['/detalhes-campanha', index]);
  }

  irParaEditarResponsaveis() {
    this.router.navigate(['/editar-responsavel']);
  }

  irParaHistoricoCompleto() {
    this.router.navigate(['/tabs/tab2']);
  }

  
  // Métodos de gerenciamento do Modal
  abrirModalDependente() {
    this.novoDependente = { nome: '', idade: '' };
    this.isModalDependenteOpen = true;
  }

  fecharModalDependente() {
    this.isModalDependenteOpen = false;
  }

  salvarDependente() {
    if (!this.novoDependente.nome.trim() || !this.novoDependente.idade.trim()) {
      return; // 
    }

    
    const dependenteFormatado = {
      id: this.dependentes.length + 1,
      nome: this.novoDependente.nome,
      idade: this.novoDependente.idade
    };

    
    this.dependentes.push(dependenteFormatado);

    
    this.fecharModalDependente();
  }
}