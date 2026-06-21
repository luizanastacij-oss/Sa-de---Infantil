import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { lockClosedOutline, createOutline } from 'ionicons/icons';

@Component({
  selector: 'app-editar-responsavel',
  templateUrl: './editar-responsavel.page.html',
  styleUrls: ['./editar-responsavel.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class EditarResponsavelPage implements OnInit {
  
  //  atualizando Objeto simulando as propriedades do banco/serviço
  responsavel = {
    nome: 'Fernanda Silva',
    cpf: '123.456.789-00',
    telefone1: '(11) 98765-4321',
    telefone2: '(11) 91234-5678',
    endereco: 'Av. Paulista, 1000 - Bela Vista'
  };

  constructor(
    private toastController: ToastController,
    private navCtrl: NavController
  ) {
    addIcons({ lockClosedOutline, createOutline });
  }

  ngOnInit() {}

  async salvarDados() {
  
    
    const toast = await this.toastController.create({
      message: 'Dados atualizados com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();

    this.navCtrl.back();
  }
}