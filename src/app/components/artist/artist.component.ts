import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ArtistsService } from '../../services/artists.service';
import { Artist } from '../../models/artist.model';

@Component({
  selector: 'app-artist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './artist.component.html',
  styleUrls: ['./artist.component.css']
})
export class ArtistComponent implements OnInit {

  artist?: Artist;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private artistsService: ArtistsService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.errorMessage = "ID artiste invalide.";
      this.loading = false;
      return;
    }

    this.artistsService.getArtistById(id).subscribe({
      next: (res) => {
        this.artist = res;
        this.loading = false;
      },
      error: (err) => {
        console.error("🔥 ERREUR API Artist :", err);
        this.errorMessage = "Impossible de charger l'artiste.";
        this.loading = false;
      }
    });
  }

  // 🔥 Getter sécurisé pour afficher les genres correctement
  get genres(): string {
    if (!this.artist || !this.artist.genres) return '';

    // Si c'est un tableau → join
    if (Array.isArray(this.artist.genres)) {
      return this.artist.genres.join(', ');
    }

    // Si c'est une string → retour direct
    return this.artist.genres;
  }
}




