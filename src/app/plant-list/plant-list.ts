import { Component, inject } from '@angular/core';
import { Base } from '../sevices/base';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-plant-list',
  imports: [FormsModule, JsonPipe],
  templateUrl: './plant-list.html',
  styleUrl: './plant-list.css',
})
export class PlantList {
  base = inject(Base)

  novenyek:any= this.base.novenyek;
  ujNoveny:any={}

  oszlopok=[
    {key:"id", text:"#", type:"plain"},
    {key:"nev", text:"Név", type:"text"},
    {key:"fajta", text:"Fajta", type:"text"},
    {key:"eletkor", text:"Kor", type:"number"},
    {key:"elohely", text:"Élőhely", type:"text"},
  ]

  ujNovenyHozzaad(){
    this.base.addPlant(this.ujNoveny)
    this.ujNoveny={}
  }

  novenyTorol(noveny:any){
    this.base.deletePlant(noveny)
  }

  novenyFrissit(noveny:any){
    this.base.updatePlant(noveny)
  }
}
