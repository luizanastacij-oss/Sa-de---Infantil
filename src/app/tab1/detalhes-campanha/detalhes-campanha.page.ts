import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DadosService } from '../../core/services/dados.service';
import { Campanha } from '../../core/models/campanha.model';

@Component({
  selector: 'app-detalhes-campanha',
  templateUrl: './detalhes-campanha.page.html',
  styleUrls: ['./detalhes-campanha.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class DetalhesCampanhaPage implements OnInit {
  campanha!: Campanha;

  constructor(
    private route: ActivatedRoute,
    private dadosService: DadosService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const campanhas = this.dadosService.getCampanhas();
    this.campanha = campanhas[id];
  }
}
