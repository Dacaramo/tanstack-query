import { MovieCard } from './MovieCard';
import type { Movie } from '@/types/movie';

interface MovieGridProps {
  movies: Movie[];
}

export function MovieGrid({ movies }: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <div className='text-center py-12'>
        <p className='text-xl text-base-content/70'>
          No se encontraron películas
        </p>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
      {movies.map((movie) => {
        return (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        );
      })}
    </div>
  );
}
