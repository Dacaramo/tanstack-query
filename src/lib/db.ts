// Base de datos simulada en memoria para el curso
// En producción, esto sería una base de datos real (PostgreSQL, MongoDB, etc.)

import { Favorite } from '@/types/favorite';
import type { Movie } from '@/types/movie';

// Simulamos una base de datos con un Map
// NOTA: Esto se resetea cada vez que reinicia el servidor
// Para persistencia real, usa una DB como PostgreSQL, DynamoDB, etc.

class InMemoryDB {
  private favorites: Map<number, Favorite> = new Map();
  private idCounter = 1;

  constructor() {
    // Pre-poblar con algunas películas favoritas para el curso
    // Esto permite demostrar mutaciones básicas (remover) antes de implementar optimistic updates
    this.seedInitialFavorites();
  }

  private seedInitialFavorites() {
    // Películas populares para tener datos iniciales en favoritos
    const initialMovies: Movie[] = [
      {
        id: 278,
        title: 'The Shawshank Redemption',
        original_title: 'The Shawshank Redemption',
        overview:
          'Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long stretch in prison, Dufresne comes to be admired by the other inmates -- including an older prisoner named Red -- for his integrity and unquenchable sense of hope.',
        poster_path: '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg',
        backdrop_path: '/avedvodAZUcwqevBfm8p4G2NziQ.jpg',
        release_date: '1994-09-23',
        vote_average: 8.7,
        vote_count: 26000,
        popularity: 100.5,
        adult: false,
        genre_ids: [18, 80],
        original_language: 'en',
        video: false,
      },
      {
        id: 238,
        title: 'The Godfather',
        original_title: 'The Godfather',
        overview:
          'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.',
        poster_path: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
        backdrop_path: '/tmU7GeKVybMWFButWEGl2M4GeiP.jpg',
        release_date: '1972-03-14',
        vote_average: 8.7,
        vote_count: 19000,
        popularity: 110.2,
        adult: false,
        genre_ids: [18, 80],
        original_language: 'en',
        video: false,
      },
      {
        id: 27205,
        title: 'Inception',
        original_title: 'Inception',
        overview:
          'Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: "inception", the implantation of another person\'s idea into a target\'s subconscious.',
        poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
        backdrop_path: '/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
        release_date: '2010-07-16',
        vote_average: 8.4,
        vote_count: 35000,
        popularity: 85.3,
        adult: false,
        genre_ids: [28, 878, 53],
        original_language: 'en',
        video: false,
      },
    ];

    initialMovies.forEach((movie) => {
      this.addFavorite(movie);
    });
  }

  // Favoritos
  getFavorites(): Favorite[] {
    return Array.from(this.favorites.values());
  }

  addFavorite(movie: Movie): Favorite {
    const favorite: Favorite = {
      id: this.idCounter++,
      movieId: movie.id,
      movie,
      addedAt: new Date().toISOString(),
    };
    this.favorites.set(movie.id, favorite);
    return favorite;
  }

  removeFavorite(movieId: number): boolean {
    return this.favorites.delete(movieId);
  }

  isFavorite(movieId: number): boolean {
    return this.favorites.has(movieId);
  }
}

// Exportar instancia única (singleton)
export const db = new InMemoryDB();
