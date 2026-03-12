import { Routes } from '@angular/router';
import { NyitoOldal } from './nyito-oldal/nyito-oldal';
import { PlantList } from './plant-list/plant-list';

export const routes: Routes = [
    {path:"", component:NyitoOldal},
    {path:"list", component:PlantList},
    {path:"**", redirectTo:""},

];
