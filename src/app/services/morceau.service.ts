import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Morceau } from '../models/morceau.model';

@Injectable({
  providedIn: 'root'
})
export class MorceauService {
  private apiUrl = 'http://localhost:9230/api/morceaux';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Morceau[]> {
    return this.http.get<Morceau[]>(this.apiUrl);
  }

  create(morceau: Morceau): Observable<Morceau> {
    return this.http.post<Morceau>(this.apiUrl, morceau);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
