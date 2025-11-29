'use client';

import { useEffect, useRef } from 'react';
import { MovieCard } from './MovieCard';
import { useInfiniteQuery } from '@tanstack/react-query';
import { discoverMoviesByGenre } from '@/lib/tmdb';

interface InfiniteMovieListProps {
  genreId: number;
  genreName: string;
}

export function InfiniteMovieList({
  genreId,
  genreName,
}: InfiniteMovieListProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ['movies', 'infinite', 'genre', genreId],
    queryFn: ({ pageParam }) => {
      return discoverMoviesByGenre(genreId, pageParam);
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });

  const loadMoreRef = useRef<HTMLDivElement>(null);

  const allMovies =
    data?.pages.flatMap((page) => {
      return page.results;
    }) ?? [];

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.5 } // Se activa cuando el 50% del elemento es visible
    );

    observer.observe(loadMoreRef.current);

    return () => {
      return observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) {
    return (
      <div className='mb-8'>
        <h2 className='text-2xl font-bold mb-4'>{genreName}</h2>
        <div className='flex gap-4 overflow-x-auto pb-4'>
          {[...Array(5)].map((_, i) => {
            return (
              <div
                key={i}
                className='skeleton h-112 w-60 shrink-0'
              ></div>
            );
          })}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className='mb-8'>
        <h2 className='text-2xl font-bold mb-4'>{genreName}</h2>
        <div className='alert alert-error'>
          <span>Error al cargar películas de {genreName}</span>
        </div>
      </div>
    );
  }

  return (
    <div className='mb-8'>
      <h2 className='text-2xl font-bold mb-4'>{genreName}</h2>

      <div className='flex gap-4 overflow-x-auto pb-4 scrollbar-thin'>
        {allMovies.map((movie) => {
          return (
            <div
              key={movie.id}
              className='w-60 h-112 shrink-0'
            >
              <MovieCard movie={movie} />
            </div>
          );
        })}

        {hasNextPage && (
          <div
            ref={loadMoreRef}
            className='shrink-0 w-60 h-112'
          >
            {isFetchingNextPage ? (
              <div className='skeleton h-112 w-60'></div>
            ) : (
              <div className='h-112 w-60 flex items-center justify-center bg-base-300 rounded-lg'>
                <span className='loading loading-spinner loading-lg'></span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
