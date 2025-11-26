export interface Show {
    id: number;
    date: string;
    name: string;
    location: string;
    ticketUrl?: string; // optionnel
  }
  
  export interface Artist {
    id: number;
    spotifyId: string;
    name: string;
    imageUrl: string;
    popularity: number;
  
    // Champs optionnels pour le front
    followers?: number; 
    genres?: string[];

    bio?: string;
    albumsCount?: number;
    concertsCount?: number;
  
    upcomingShows?: Show[];
    signatureUrl?: string;
  }
  
  
  
  
  
  