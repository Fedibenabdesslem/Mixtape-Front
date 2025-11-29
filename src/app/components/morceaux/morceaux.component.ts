import { Component, OnInit } from '@angular/core';
import { MorceauService } from '../../services/morceau.service';
import { Morceau } from '../../models/morceau.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from '../../app-routing.module';
import { HttpClient, HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-morceaux',
  templateUrl: './morceaux.component.html',
  styleUrls: ['./morceaux.component.css'],
  imports: [FormsModule,CommonModule,HttpClientModule]
})
export class MorceauxComponent implements OnInit {
  morceaux: Morceau[] = [];
  newMorceau: Morceau = { titre: '', genre: '', duree: 0, urlFichier: '' };

  constructor(private morceauService: MorceauService) { }

  ngOnInit(): void {
    this.loadMorceaux();
  }

  loadMorceaux() {
    this.morceauService.getAll().subscribe(data => this.morceaux = data);
  }

  ajouterMorceau() {
    this.morceauService.create(this.newMorceau).subscribe(() => {
      this.loadMorceaux();
      this.newMorceau = { titre: '', genre: '', duree: 0, urlFichier: '' };
    });
  }

  supprimerMorceau(id: number) {
    this.morceauService.delete(id).subscribe(() => this.loadMorceaux());
  }
}
