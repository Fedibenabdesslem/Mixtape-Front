import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ArtistsService } from '../../services/artists.service';
import { Artist } from '../../models/artist.model';

@Component({
  selector: 'app-artists',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './artists.component.html',
  styleUrls: ['./artists.component.css']
})
export class ArtistsComponent implements OnInit {

  artists: Artist[] = [];
  loading = true;
  query: string = '';

  constructor(private artistsService: ArtistsService) {}

  ngOnInit(): void {
    this.searchArtists();
  }

  searchArtists(): void {
    this.loading = true;
    this.artistsService.getArtists(this.query || 'a').subscribe({
      next: (res) => {
        this.artists = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
}



