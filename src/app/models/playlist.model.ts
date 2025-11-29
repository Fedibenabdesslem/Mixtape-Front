import { Morceau } from './morceau.model';

export interface Playlist {
  id?: number;                   // optionnel pour la création
  titre: string;
  description?: string;          // facultatif
  dateCreation?: string;         // ISO string (LocalDateTime côté backend)
  morceaux?: Morceau[];          // liste des morceaux
}
