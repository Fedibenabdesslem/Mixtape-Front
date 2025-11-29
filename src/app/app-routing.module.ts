import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes'; // Ton fichier routes séparé

@NgModule({
  imports: [RouterModule.forRoot(routes)], // ✅ unique ici
  exports: [RouterModule]
})
export class AppRoutingModule { }
