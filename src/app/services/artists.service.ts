import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Artist } from '../models/artist.model';

@Injectable({
  providedIn: 'root'
})
export class ArtistsService {
  private apiUrl = 'http://localhost:9230/api/artists'; // backend Spring Boot

  constructor(private http: HttpClient) { }

  // Récupérer tous les artistes
  getArtists(query: string = 'a'): Observable<Artist[]> {
    return this.http.get<Artist[]>(`${this.apiUrl}/search?q=${encodeURIComponent(query)}`);
  }
  
  // Récupérer un artiste par son ID
  getArtistById(id: number): Observable<Artist> {
    return this.http.get<Artist>(`${this.apiUrl}/${id}`);
  }
  createArtist(artist: Artist): Observable<Artist> {
    return this.http.post<Artist>(`${this.apiUrl}`, artist);
  }
}

