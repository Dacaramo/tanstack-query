import { Movie } from './movie';

export interface Favorite {
  id: number;
  movieId: number;
  movie: Movie;
  addedAt: string;
}
