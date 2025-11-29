import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export function useRemoveFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (movieId: number) => {
      const { data } = await axios.delete(`/api/favorites/${movieId}`);
      return data;
    },
    onSuccess: () => {
      // queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
    onError: (error) => {
      console.error('Error al quitar de favoritos:', error);
    },
  });
}
