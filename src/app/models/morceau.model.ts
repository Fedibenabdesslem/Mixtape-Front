export interface Morceau {
  id?: number;        // optionnel pour la création
  titre: string;
  genre: string;
  duree: number;      // en secondes
  urlFichier: string;
  nbLectures?: number; // optionnel, sera géré côté backend
}
