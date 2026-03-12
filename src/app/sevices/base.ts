import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Base {
  apiURL="http://172.16.16.148:5238/api/plants"
  http=inject(HttpClient)

  novenyek = signal<any>([])

  constructor(){
    this.loadPlants()
  }

  loadPlants(){
    this.http.get(this.apiURL).subscribe(
      (adatok)=>this.novenyek.set(adatok)
    )
  }

  updatePlant(noveny:any){
    this.http.put(this.apiURL+"/"+noveny.id, noveny).subscribe(
      ()=>this.loadPlants()
    )
  }

  deletePlant(noveny:any){
    this.http.delete(this.apiURL+"/"+noveny.id).subscribe(
      ()=>this.loadPlants()
    )
  }
  addPlant(noveny:any){
    this.http.post(this.apiURL, noveny).subscribe(
      ()=>this.loadPlants()
    )
  }

}
