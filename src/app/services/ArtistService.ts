import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Artist } from '../models/artist.model';

@Injectable({
  providedIn: 'root'
})
export class ArtistsService {

  private apiUrl = 'http://localhost:9230/api/artists';

  constructor(private http: HttpClient) {}

  // 🔎 Recherche d'artistes via Spotify
  getArtists(query: string = 'a'): Observable<Artist[]> {
    return this.http.get<Artist[]>(`${this.apiUrl}/search?q=${encodeURIComponent(query)}`);
  }

  // 🎵 Obtenir un artiste via son Spotify ID
  getArtistById(spotifyId: string): Observable<Artist> {
    return this.http.get<Artist>(`${this.apiUrl}/spotify/${spotifyId}`);
  }

  // 🛢️ Enrichir la base locale depuis Spotify
  fillDatabase(query: string): Observable<string> {
    return this.http.get(`${this.apiUrl}/fill?query=${encodeURIComponent(query)}`, {
      responseType: 'text'
    });
  }

  // ➕ Ajouter un artiste (préparé côté Angular)
  createArtist(artist: Artist): Observable<Artist> {
    return this.http.post<Artist>(`${this.apiUrl}`, artist);
  }

}
