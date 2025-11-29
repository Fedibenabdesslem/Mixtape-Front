import { Component, OnInit } from '@angular/core';
import { PlaylistService } from '../../services/playlist.service';
import { Playlist } from '../../models/playlist.model';
import { Morceau } from '../../models/morceau.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from '../../app-routing.module';
import { HttpClient, HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-playlists',
  templateUrl: './playlists.component.html',
  styleUrls: ['./playlists.component.css'],
  imports: [FormsModule,CommonModule,HttpClientModule]
})
export class PlaylistsComponent implements OnInit {
  playlists: Playlist[] = [];
  newPlaylist: Playlist = { titre: '', description: '', morceaux: [] };
  selectedMorceau: Morceau | null = null;

  constructor(private playlistService: PlaylistService) { }

  ngOnInit(): void {
    this.loadPlaylists();
  }

  loadPlaylists() {
    this.playlistService.getAllPlaylists().subscribe(data => this.playlists = data);
  }

  creerPlaylist() {
    this.playlistService.creerPlaylist(this.newPlaylist).subscribe(() => {
      this.loadPlaylists();
      this.newPlaylist = { titre: '', description: '', morceaux: [] };
    });
  }

  supprimerPlaylist(id: number) {
    this.playlistService.supprimerPlaylist(id).subscribe(() => this.loadPlaylists());
  }

  ajouterMorceau(playlist: Playlist) {
    if (this.selectedMorceau) {
      this.playlistService.ajouterMorceau(playlist.id!, this.selectedMorceau)
        .subscribe(() => this.loadPlaylists());
    }
  }
}
