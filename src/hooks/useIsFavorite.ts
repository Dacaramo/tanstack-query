import { useGetFavorites } from './useGetFavorites';

export function useIsFavorite(movieId: number) {
  const { data: favorites = [] } = useGetFavorites();
  return favorites.some((fav) => {
    return fav.movieId === movieId;
  });
}
