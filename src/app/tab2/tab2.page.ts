import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  heartHalfOutline, bookOutline, personOutline, chevronForwardOutline, 
  checkmarkCircleOutline, alertCircleOutline, timeOutline, logOutOutline,
  calendarOutline, barcodeOutline, businessOutline, medalOutline, locationOutline, closeOutline
} from 'ionicons/icons';

import { DadosService } from '../core/services/dados.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class Tab2Page implements OnInit {
  dependentes: any[] = [];
  dependenteSelecionadoId: number | null = null;
  historicoFiltrado: any[] = [];

  // Variáveis para controle do Modal Inline de Detalhes
  isModalOpen = false;
  vacinaSelecionada: any = null;

  constructor(private dadosService: DadosService, private router: Router) {
    addIcons({ 
      heartHalfOutline, bookOutline, personOutline, chevronForwardOutline, 
      checkmarkCircleOutline, alertCircleOutline, timeOutline, logOutOutline,
      calendarOutline, barcodeOutline, businessOutline, medalOutline, locationOutline, closeOutline
    });
  }

  ngOnInit() {
    this.dependentes = this.dadosService.getCriancas() || [];
    
    if (this.dependentes.length > 0) {
      this.dependenteSelecionadoId = this.dependentes[0].id || 1;
      this.atualizarHistorico();
    }
  }

  onDependenteChange() {
    this.atualizarHistorico();
  }

  atualizarHistorico() {
    const historicoGeral = this.dadosService.getHistorico() || [];

    if (this.dependenteSelecionadoId !== null) {
      this.historicoFiltrado = historicoGeral.filter((h: any) => 
        h.criancaId === this.dependenteSelecionadoId || 
        h.idCrianca === this.dependenteSelecionadoId ||
        h.dependenteId === this.dependenteSelecionadoId
      );

      if (this.historicoFiltrado.length === 0) {
        if (this.dependenteSelecionadoId === 1) {
          this.historicoFiltrado = historicoGeral.slice(0, 3);
        } else {
          this.historicoFiltrado = historicoGeral.slice(3);
        }
      }
    } else {
      this.historicoFiltrado = [];
    }

    this.historicoFiltrado = this.historicoFiltrado.map(h => ({
      ...h,
      status: h.status || 'aplicada'
    }));
  }

  // Mudança estratégica: Em vez de navegar de página, abre o Modal Inline com os dados
  irParaDetalhesVacina(vacina: any, index: number) {
    this.vacinaSelecionada = vacina;
    this.isModalOpen = true;
  }

  fecharModal() {
    this.isModalOpen = false;
    this.vacinaSelecionada = null;
  }
}