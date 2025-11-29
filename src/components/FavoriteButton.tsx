'use client';

import { useIsFavorite } from '@/hooks/useIsFavorite';
import { useToggleFavoriteOptimistic } from '@/hooks/useToggleFavoriteOptimistic';
import type { Movie } from '@/types/movie';

interface FavoriteButtonProps {
  movie: Movie;
}

export function FavoriteButton({ movie }: FavoriteButtonProps) {
  const isFavorite = useIsFavorite(movie.id);
  const { mutate } = useToggleFavoriteOptimistic();

  const handleClick = () => {
    mutate({
      movie,
      isCurrentlyFavorite: isFavorite,
    });
  };

  return (
    <button
      onClick={handleClick}
      className={`btn btn-lg`}
    >
      {isFavorite ? '❤️' : '🤍'}
      {isFavorite ? ' Quitar de favoritos' : ' Agregar a favoritos'}
    </button>
  );
}
