'use client';

import { useGetFavorites } from '@/hooks/useGetFavorites';
import Image from 'next/image';
import { getImageUrl } from '@/lib/tmdb';
import { useRemoveFavorite } from '@/hooks/useRemoveFavorite';

export default function FavoritesPage() {
  const { data: favorites = [], isLoading, isError } = useGetFavorites();
  const { mutate, isPending } = useRemoveFavorite();

  const handleRemove = (movieId: number) => {
    mutate(movieId);
  };

  if (isLoading) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <h1 className='text-4xl font-bold mb-8'>Mis Favoritos</h1>
        <div className='flex justify-center py-12'>
          <span className='loading loading-spinner loading-lg'></span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <h1 className='text-4xl font-bold mb-8'>Mis Favoritos</h1>
        <div className='alert alert-error'>
          <span>Error al cargar favoritos</span>
        </div>
      </div>
    );
  }

  return (
    <div className='container mx-auto px-4 py-8'>
      <div className='mb-8'>
        <h1 className='text-4xl font-bold mb-2'>Mis Favoritos</h1>
        <p className='text-base-content/70'>
          {favorites.length} {favorites.length === 1 ? 'película' : 'películas'}{' '}
          guardadas
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className='text-center py-12'>
          <div className='text-6xl mb-4'>🎬</div>
          <p className='text-xl text-base-content/70 mb-4'>
            No tienes películas favoritas aún
          </p>
        </div>
      ) : (
        <>
          <div className='space-y-3'>
            {favorites.map((fav) => {
              return (
                <div
                  key={fav.id}
                  className='flex items-center gap-4 bg-base-200 p-4 rounded-lg'
                >
                  {/* Miniatura de la película */}
                  <div className='relative w-16 h-24 shrink-0 rounded overflow-hidden'>
                    <Image
                      src={getImageUrl(fav.movie.poster_path, 'w200')}
                      alt={fav.movie.title}
                      fill
                      className='object-cover'
                    />
                  </div>

                  {/* Información de la película */}
                  <div className='flex-1 min-w-0'>
                    <h3 className='font-semibold text-lg truncate'>
                      {fav.movie.title}
                    </h3>
                    <p className='text-sm text-base-content/70'>
                      ⭐ {fav.movie.vote_average.toFixed(1)} •{' '}
                      {fav.movie.release_date}
                    </p>
                    <p className='text-xs text-base-content/50 mt-1'>
                      Agregado: {new Date(fav.addedAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Botón de eliminar */}
                  <button
                    onClick={() => {
                      return handleRemove(fav.movieId);
                    }}
                    className='btn btn-error btn-sm shrink-0'
                    disabled={isPending}
                  >
                    {isPending ? (
                      <span className='loading loading-spinner loading-xs'></span>
                    ) : (
                      '❌ Quitar'
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
