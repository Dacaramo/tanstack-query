import { Favorite } from '@/types/favorite';
import { Movie } from '@/types/movie';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

export function useToggleFavoriteOptimistic() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      movie,
      isCurrentlyFavorite,
    }: {
      movie: Movie;
      isCurrentlyFavorite: boolean;
    }) => {
      if (isCurrentlyFavorite) {
        await axios.delete(`/api/favorites/${movie.id}`);
        return { action: 'removed' as const, movie };
      } else {
        await axios.post('https://esto-no-existe.com/api/favorites', {
          movie,
        });
        return { action: 'added' as const, movie };
      }
    },
    onMutate: async ({ movie, isCurrentlyFavorite }) => {
      const previousFavorites = queryClient.getQueryData<Favorite[]>([
        'favorites',
      ]);

      queryClient.setQueryData<Favorite[]>(['favorites'], (old = []) => {
        if (isCurrentlyFavorite) {
          return old.filter((fav) => {
            return fav.movieId !== movie.id;
          });
        } else {
          const newFavorite: Favorite = {
            id: Date.now(),
            movieId: movie.id,
            movie,
            addedAt: new Date().toISOString(),
          };
          return [...old, newFavorite];
        }
      });

      return { previousFavorites };
    },
    onError: (error, variables, context) => {
      if (context?.previousFavorites) {
        queryClient.setQueryData(['favorites'], context.previousFavorites);
      }
      console.error('Error en toggle favorite:', error);

      const action = variables.isCurrentlyFavorite ? 'remover de' : 'añadir a';
      toast.error(`Error desconocido: No se pudo ${action} favoritos`);
    },
    // Refetch para asegurar sincronización con el servidor
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
}
