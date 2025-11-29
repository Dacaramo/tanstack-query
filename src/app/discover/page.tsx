'use client';

import { useState, useEffect } from 'react';
import { useQuery, useQueries } from '@tanstack/react-query';
import { discoverMoviesByGenre, getGenres } from '@/lib/tmdb';
import { MovieGrid } from '@/components/MovieGrid';

export default function DiscoverPage() {
  const {
    data: genresData,
    isLoading: isLoadingGenres,
    isError: isErrorGenres,
  } = useQuery({
    queryKey: ['genres'],
    queryFn: async () => {
      return await getGenres();
    },
  });

  const genres = genresData?.genres || [];
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);

  const genreQueries = useQueries({
    queries: genres.map((genre) => {
      return {
        queryKey: ['movies', 'genre', genre.id, 1],
        queryFn: () => {
          return discoverMoviesByGenre(genre.id, 1);
        },
        /* Cada query puede tener una configuración diferente 
        Ejemplo: más reintentos para Acción */
        retry: genre.id === 28 ? 3 : 1,
      };
    }),
  });

  const isAnyLoading = genreQueries.some((q) => {
    return q.isLoading;
  });
  const isAnyError = genreQueries.some((q) => {
    return q.isError;
  });

  const selectedIndex = genres.findIndex((g) => {
    return g.id === selectedGenre;
  });
  const selectedQuery = genreQueries[selectedIndex];

  useEffect(() => {
    if (!selectedGenre && genres.length > 0) {
      setSelectedGenre(genres[0].id);
    }
  }, [selectedGenre, genres]);

  if (isLoadingGenres) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <h1 className='text-4xl font-bold mb-8'>Descubrir Películas</h1>
        <div className='flex justify-center py-12'>
          <div className='text-center'>
            <span className='loading loading-spinner loading-lg'></span>
            <p className='mt-4 text-base-content/70'>Cargando géneros...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isErrorGenres) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <h1 className='text-4xl font-bold mb-8'>Descubrir Películas</h1>
        <div className='alert alert-error'>
          <span>Error al cargar los géneros de películas</span>
        </div>
      </div>
    );
  }

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-4xl font-bold mb-8'>Descubrir Películas</h1>

      {/* Estado global de carga */}
      {isAnyLoading && (
        <div className='alert alert-warning mb-6'>
          <span className='loading loading-spinner'></span>
          <span>Cargando algunas categorías...</span>
        </div>
      )}

      {/* Estado de error global */}
      {isAnyError && (
        <div className='alert alert-error mb-6'>
          <span>Hubo un error cargando algunas categorías</span>
        </div>
      )}

      {/* Tabs de géneros */}
      <div className='tabs tabs-boxed mb-8 flex-wrap'>
        {genres.map((genre, index) => {
          const query = genreQueries[index];
          return (
            <button
              key={genre.id}
              className={`tab ${
                selectedGenre === genre.id ? 'tab-active' : ''
              }`}
              onClick={() => {
                return setSelectedGenre(genre.id);
              }}
            >
              {genre.name}
              {/* Indicador de loading */}
              {query?.isLoading && (
                <span className='loading loading-spinner loading-xs ml-2'></span>
              )}
              {/* Badge con cantidad de resultados */}
              {query?.data && (
                <span className='badge badge-sm ml-2'>
                  {query.data.results.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Contenido del tab seleccionado */}
      <div>
        {selectedQuery?.isLoading ? (
          <div className='flex justify-center py-12'>
            <span className='loading loading-spinner loading-lg'></span>
          </div>
        ) : selectedQuery?.isError ? (
          <div className='alert alert-error'>
            <span>
              Error al cargar películas de {genres[selectedIndex]?.name}
            </span>
          </div>
        ) : selectedQuery?.data ? (
          <>
            <div className='mb-4'>
              <h2 className='text-2xl font-bold'>
                Películas de {genres[selectedIndex]?.name}
              </h2>
              <p className='text-base-content/70'>
                {selectedQuery.data.total_results} películas disponibles
              </p>
            </div>
            <MovieGrid movies={selectedQuery.data.results} />
          </>
        ) : null}
      </div>
    </div>
  );
}
