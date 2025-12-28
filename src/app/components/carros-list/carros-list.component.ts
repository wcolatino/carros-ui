import { Component } from '@angular/core';
import { Carro } from '../../models/carro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carros-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carros-list.component.html',
  styleUrl: './carros-list.component.scss'
})
export class CarrosListComponent {

  carros: Carro [] = []; //Inicialista uma lista vazia do tipo Carro.

  constructor(){
    
    let carro1: Carro = new Carro(); //Let - usado apra declarar objetos dentro de métodos ou construtores;
    carro1.id=1;
    carro1.marca="Ford"
    carro1.nome="Fiesta"

    let carro2: Carro = new Carro(); //Let - usado apra declarar objetos dentro de métodos ou construtores;
    carro2.id=2;
    carro2.marca="Fiat"
    carro2.nome="Uno"

    let carro3: Carro = new Carro(); //Let - usado apra declarar objetos dentro de métodos ou construtores;
    carro3.id=3;
    carro3.marca="Monza"
    carro3.nome="Chevrolet"

    this.carros.push(carro1, carro2, carro3);
  
  }

}
