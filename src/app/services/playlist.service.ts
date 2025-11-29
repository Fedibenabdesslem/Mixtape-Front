import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Playlist } from '../models/playlist.model';
import { Morceau } from '../models/morceau.model';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  private apiUrl = 'http://localhost:9230/api/playlists';

  constructor(private http: HttpClient) { }

  // CRUD Playlist
  getAllPlaylists(): Observable<Playlist[]> {
    return this.http.get<Playlist[]>(this.apiUrl);
  }

  getPlaylistById(id: number): Observable<Playlist> {
    return this.http.get<Playlist>(`${this.apiUrl}/${id}`);
  }

  creerPlaylist(playlist: Playlist): Observable<Playlist> {
    return this.http.post<Playlist>(this.apiUrl, playlist);
  }

  supprimerPlaylist(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Ajouter un morceau à une playlist
  ajouterMorceau(playlistId: number, morceau: Morceau): Observable<Playlist> {
    return this.http.post<Playlist>(`${this.apiUrl}/${playlistId}/morceaux`, morceau);
  }

  // Supprimer un morceau d'une playlist
  supprimerMorceau(playlistId: number, morceau: Morceau): Observable<Playlist> {
    return this.http.request<Playlist>('delete', `${this.apiUrl}/${playlistId}/morceaux`, { body: morceau });
  }
}
